import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import ImageGeneratorView from './ImageGeneratorView.vue';
import { resetPlansStore } from '@/composables/usePlans';
import { SUBSCRIPTION_STORAGE_KEY, resetSubscriptionStore, useSubscription } from '@/composables/useSubscription';
import { ApiError } from '@/services/api';
import { generateImage, uploadReferenceImage } from '@/services/generation';
import { getPlans, getSubscription } from '@/services/subscriptions';
import { PLANS_RESPONSE, mountWithApp, subscriptionState } from '@/test/helpers';
import { formatTime } from '@/utils/format';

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

const RESETS_AT = '2026-12-10T05:00:00Z';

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
});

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
});
