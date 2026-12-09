import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { enableAutoUnmount, flushPromises } from '@vue/test-utils';
import ImageGeneratorView from './ImageGeneratorView.vue';
import { PROGRESS_INTERVAL_MS } from '@/components/GenerationProgress.vue';
import { resetPlansStore } from '@/composables/usePlans';
import { SUBSCRIPTION_STORAGE_KEY, resetSubscriptionStore, useSubscription } from '@/composables/useSubscription';
import { ApiError } from '@/services/api';
import { downloadImage, generateImage, uploadReferenceImage } from '@/services/generation';
import { getPlans, getSubscription } from '@/services/subscriptions';
import type { GenerateResponse } from '@/services/types';
import { PLANS_RESPONSE, mountWithApp, subscriptionState } from '@/test/helpers';
import { formatTime } from '@/utils/format';
import { loadLastResult, saveLastResult } from '@/utils/lastResultStore';

vi.mock('@/services/subscriptions', () => ({
  getPlans: vi.fn(),
  createSubscription: vi.fn(),
  getSubscription: vi.fn(),
  renewSubscription: vi.fn()
}));
vi.mock('@/services/generation', () => ({
  uploadReferenceImage: vi.fn(),
  generateImage: vi.fn(),
  downloadImage: vi.fn()
}));
vi.mock('@/utils/lastResultStore', () => ({
  loadLastResult: vi.fn(),
  saveLastResult: vi.fn(),
  clearLastResult: vi.fn()
}));

enableAutoUnmount(afterEach);

const RESETS_AT = '2026-12-10T05:00:00Z';
const SUCCESS: GenerateResponse = { imageUrl: 'data:image/png;base64,AA', generationId: 'g1', usage: { used: 4, limit: 20, resetsAt: RESETS_AT } };

async function setup(state: ReturnType<typeof subscriptionState> | null, path = '/images?prompt=un%20drag%C3%B3n%20de%20cristal') {
  if (state) {
    localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify({ code: state.code }));
    vi.mocked(getSubscription).mockResolvedValue(state);
    await useSubscription().refresh();
  }
  const { wrapper } = await mountWithApp(ImageGeneratorView, { path });
  return wrapper;
}

const generateButton = (wrapper: Awaited<ReturnType<typeof setup>>) => wrapper.find('[data-testid="generate-button"]');

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
  resetPlansStore();
  resetSubscriptionStore();
  vi.mocked(getPlans).mockReset().mockResolvedValue(PLANS_RESPONSE);
  vi.mocked(getSubscription).mockReset();
  vi.mocked(generateImage).mockReset();
  vi.mocked(uploadReferenceImage).mockReset();
  vi.mocked(downloadImage).mockReset();
  vi.mocked(loadLastResult).mockReset().mockResolvedValue(null);
  vi.mocked(saveLastResult).mockReset().mockResolvedValue();
});

afterEach(() => {
  vi.useRealTimers();
});

const beforeUnloadPrevented = () => {
  const event = new Event('beforeunload', { cancelable: true });
  window.dispatchEvent(event);
  return event.defaultPrevented;
};

const bodyButton = (text: string) =>
  Array.from(document.body.querySelectorAll<HTMLButtonElement>('button')).find((b) => b.textContent?.trim() === text || b.getAttribute('aria-label') === text);

describe('ImageGeneratorView', () => {
  it('sin código muestra "Suscríbete desde S/15/mes" y el botón deshabilitado', async () => {
    const wrapper = await setup(null);

    const panel = wrapper.find('[data-testid="subscription-panel"]');
    expect(panel.find('[data-state="none"]').exists()).toBe(true);
    expect(panel.text()).toContain('Suscríbete desde S/15/mes');
    expect(panel.text()).toContain('Ya tengo un código');
    expect(generateButton(wrapper).attributes('disabled')).toBeDefined();
  });

  it('con el pago en verificación el botón sigue deshabilitado', async () => {
    const wrapper = await setup(subscriptionState({ status: 'pending', daysLeft: 0 }));

    expect(wrapper.find('[data-state="pending"]').text()).toContain('Tu pago está en verificación');
    expect(generateButton(wrapper).attributes('disabled')).toBeDefined();
  });

  it('sin cupo el botón está deshabilitado y explica cuándo se reinicia', async () => {
    const wrapper = await setup(subscriptionState({ usage: { used: 20, limit: 20, resetsAt: RESETS_AT } }));

    expect(generateButton(wrapper).attributes('disabled')).toBeDefined();
    expect(wrapper.text()).toContain(`se reinicia a las ${formatTime(RESETS_AT, 'es')}`);
  });

  it('con suscripción activa, cupo y prompt válido permite generar y actualiza el uso', async () => {
    const wrapper = await setup(subscriptionState({ usage: { used: 3, limit: 20, resetsAt: RESETS_AT } }));
    expect(wrapper.find('[data-state="active"]').text()).toContain('Hoy: 3/20');
    vi.mocked(generateImage).mockResolvedValue({
      imageUrl: 'data:image/png;base64,AA',
      generationId: 'g1',
      usage: { used: 4, limit: 20, resetsAt: RESETS_AT }
    });
    // Tras generar, el refresco del estado ya trae el uso nuevo
    vi.mocked(getSubscription).mockResolvedValue(subscriptionState({ usage: { used: 4, limit: 20, resetsAt: RESETS_AT } }));

    expect(generateButton(wrapper).attributes('disabled')).toBeUndefined();
    await generateButton(wrapper).trigger('click');
    await flushPromises();

    expect(vi.mocked(generateImage).mock.calls[0]![0]).toMatchObject({ subscriptionCode: 'DD-ABCD-EFGH', prompt: 'un dragón de cristal' });
    expect(wrapper.find('[data-state="active"]').text()).toContain('Hoy: 4/20');
  });

  it('con un prompt vacío el botón está deshabilitado', async () => {
    const wrapper = await setup(subscriptionState(), '/images');
    expect(generateButton(wrapper).attributes('disabled')).toBeDefined();
  });

  it('DAILY_LIMIT_REACHED muestra la hora de reinicio formateada', async () => {
    const wrapper = await setup(subscriptionState({ usage: { used: 19, limit: 20, resetsAt: RESETS_AT } }));
    vi.mocked(generateImage).mockRejectedValue(new ApiError(429, 'DAILY_LIMIT_REACHED', 'Llegaste al límite... 2026-12-10T00:00:00-05:00'));

    await generateButton(wrapper).trigger('click');
    await flushPromises();

    const dialog = document.body.querySelector('[role="alertdialog"]');
    expect(dialog?.textContent).toContain(`Alcanzaste tus 20 imágenes de hoy; se reinicia a las ${formatTime(RESETS_AT, 'es')}.`);
    expect(dialog?.textContent).not.toContain('2026-12-10T00:00:00');
  });

  it('GENERATION_FAILED ofrece reintentar y explica que no se descontó', async () => {
    const wrapper = await setup(subscriptionState());
    vi.mocked(generateImage)
      .mockRejectedValueOnce(new ApiError(502, 'GENERATION_FAILED', 'x'))
      .mockResolvedValueOnce({ imageUrl: 'data:image/png;base64,AA', generationId: 'g2', usage: { used: 4, limit: 20, resetsAt: RESETS_AT } });

    await generateButton(wrapper).trigger('click');
    await flushPromises();
    const dialog = document.body.querySelector('[role="alertdialog"]')!;
    expect(dialog.textContent).toContain('No se descontó de tu cupo');

    const retry = Array.from(dialog.querySelectorAll('button')).find((b) => b.textContent?.includes('Reintentar'))!;
    retry.click();
    await flushPromises();

    expect(generateImage).toHaveBeenCalledTimes(2);
  });

  it('re-sube la imagen de referencia en cada generación', async () => {
    const wrapper = await setup(subscriptionState());
    let n = 0;
    vi.mocked(uploadReferenceImage).mockImplementation(async () => `up-${++n}`);
    vi.mocked(generateImage).mockResolvedValue({ imageUrl: 'data:image/png;base64,AA', generationId: 'g', usage: { used: 4, limit: 20, resetsAt: RESETS_AT } });

    const input = wrapper.find('input[type="file"]');
    const file = new File(['x'], 'ref.png', { type: 'image/png' });
    Object.defineProperty(input.element, 'files', { value: [file], configurable: true });
    await input.trigger('change');

    await generateButton(wrapper).trigger('click');
    await flushPromises();
    // Cierra el resultado sin perder nada y vuelve a generar con la misma referencia
    vi.mocked(generateImage).mockClear();
    await generateButton(wrapper).trigger('click');
    await flushPromises();

    expect(uploadReferenceImage).toHaveBeenCalledTimes(2);
    expect(vi.mocked(generateImage).mock.calls[0]![0].referenceImageId).toBe('up-2');
  });

  it('mientras genera rota mensajes de progreso y avisa antes de cerrar la pestaña', async () => {
    const wrapper = await setup(subscriptionState());
    let finish!: (response: GenerateResponse) => void;
    vi.mocked(generateImage).mockReturnValue(new Promise((resolve) => (finish = resolve)));
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });

    expect(beforeUnloadPrevented()).toBe(false);
    await generateButton(wrapper).trigger('click');
    await flushPromises();

    const progress = () => wrapper.find('[data-testid="generation-progress"]');
    expect(progress().attributes('aria-live')).toBe('polite');
    expect(progress().text()).toContain('1 a 3 minutos');
    vi.advanceTimersByTime(PROGRESS_INTERVAL_MS);
    await nextTick();
    expect(progress().text()).toBe('Leyendo tu descripción…');
    expect(beforeUnloadPrevented()).toBe(true);

    finish(SUCCESS);
    await flushPromises();
    expect(progress().exists()).toBe(false);
    expect(beforeUnloadPrevented()).toBe(false);
  });

  it('guarda el resultado y pide confirmación al cerrarlo sin descargar', async () => {
    const wrapper = await setup(subscriptionState());
    vi.mocked(generateImage).mockResolvedValue(SUCCESS);
    vi.mocked(getSubscription).mockResolvedValue(subscriptionState({ usage: SUCCESS.usage }));

    await generateButton(wrapper).trigger('click');
    await flushPromises();
    expect(saveLastResult).toHaveBeenCalledWith(expect.objectContaining({ imageUrl: SUCCESS.imageUrl, prompt: 'un dragón de cristal' }));

    bodyButton('Cerrar')!.click();
    await flushPromises();
    expect(document.body.textContent).toContain('¿Cerrar sin descargar?');

    bodyButton('Seguir viéndola')!.click();
    await flushPromises();
    expect(document.body.textContent).not.toContain('¿Cerrar sin descargar?');
    expect(document.body.querySelector(`img[src="${SUCCESS.imageUrl}"]`)).not.toBeNull();

    bodyButton('Cerrar')!.click();
    await flushPromises();
    bodyButton('Cerrar sin descargar')!.click();
    await flushPromises();
    expect(document.body.querySelector(`img[src="${SUCCESS.imageUrl}"]`)).toBeNull();
    // El formulario queda listo para otra imagen
    expect((wrapper.find('textarea').element as HTMLTextAreaElement).value).toBe('');
  });

  it('si ya se descargó, cierra el resultado sin preguntar', async () => {
    const wrapper = await setup(subscriptionState());
    vi.mocked(generateImage).mockResolvedValue(SUCCESS);
    vi.mocked(getSubscription).mockResolvedValue(subscriptionState({ usage: SUCCESS.usage }));

    await generateButton(wrapper).trigger('click');
    await flushPromises();
    bodyButton('Descargar Imagen')!.click();
    await flushPromises();
    expect(downloadImage).toHaveBeenCalledWith(SUCCESS.imageUrl);

    bodyButton('Cerrar')!.click();
    await flushPromises();
    expect(document.body.textContent).not.toContain('¿Cerrar sin descargar?');
    expect(document.body.querySelector(`img[src="${SUCCESS.imageUrl}"]`)).toBeNull();
  });

  it('"Ver mi última imagen" abre la imagen guardada en este navegador', async () => {
    const stored = { imageUrl: 'data:image/png;base64,LAST', prompt: 'un faro en la tormenta', generationId: 'old', createdAt: '2026-12-08T10:00:00Z' };
    vi.mocked(loadLastResult).mockResolvedValue(stored);
    const wrapper = await setup(subscriptionState());

    await wrapper.find('[data-testid="show-last-result"]').trigger('click');
    await flushPromises();
    expect(document.body.querySelector(`img[src="${stored.imageUrl}"]`)).not.toBeNull();
    expect(document.body.textContent).toContain('un faro en la tormenta');

    // Ya está guardada: se cierra sin pedir confirmación
    bodyButton('Cerrar')!.click();
    await flushPromises();
    expect(document.body.textContent).not.toContain('¿Cerrar sin descargar?');
    expect(document.body.querySelector(`img[src="${stored.imageUrl}"]`)).toBeNull();
  });

  it('sin imagen guardada no muestra "Ver mi última imagen"', async () => {
    const wrapper = await setup(subscriptionState());
    expect(wrapper.find('[data-testid="show-last-result"]').exists()).toBe(false);
  });
});
