import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import SubscribeView from './SubscribeView.vue';
import { resetPlansStore } from '@/composables/usePlans';
import { resetSubscriptionStore } from '@/composables/useSubscription';
import { createSubscription, getPlans, getSubscription } from '@/services/subscriptions';
import { PLANS_RESPONSE, mountWithApp, subscriptionState } from '@/test/helpers';

vi.mock('@/services/subscriptions', () => ({
  getPlans: vi.fn(),
  createSubscription: vi.fn(),
  getSubscription: vi.fn(),
  renewSubscription: vi.fn()
}));

const mountView = (path = '/subscribe') =>
  mountWithApp(SubscribeView, { path, routes: [{ path: '/subscribe', name: 'subscribe', component: SubscribeView }] });

const checkedPlan = (wrapper: Awaited<ReturnType<typeof mountView>>['wrapper']) =>
  (wrapper.findAll('input[type="radio"]').find((input) => (input.element as HTMLInputElement).checked)?.element as HTMLInputElement)
    ?.value;

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
  resetPlansStore();
  resetSubscriptionStore();
  vi.mocked(getPlans).mockReset().mockResolvedValue(PLANS_RESPONSE);
  vi.mocked(createSubscription).mockReset();
  vi.mocked(getSubscription).mockReset();
  vi.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({
    ...new Intl.DateTimeFormat().resolvedOptions(),
    timeZone: 'Europe/Madrid'
  });
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['es-ES']);
});

describe('SubscribeView', () => {
  it('muestra los dos planes con los precios de /api/plans', async () => {
    const { wrapper } = await mountView();

    expect(wrapper.find('[data-plan="PE"]').text()).toContain('S/15');
    expect(wrapper.find('[data-plan="INTL"]').text()).toContain('$5');
  });

  it('preselecciona el plan de ?plan=', async () => {
    const { wrapper } = await mountView('/subscribe?plan=PE');
    expect(checkedPlan(wrapper)).toBe('PE');
  });

  it('preselecciona PE con la zona horaria de Lima', async () => {
    vi.mocked(Intl.DateTimeFormat.prototype.resolvedOptions).mockReturnValue({
      ...new Intl.DateTimeFormat().resolvedOptions(),
      timeZone: 'America/Lima'
    });
    const { wrapper } = await mountView();
    expect(checkedPlan(wrapper)).toBe('PE');
  });

  it('preselecciona INTL fuera de Perú', async () => {
    const { wrapper } = await mountView();
    expect(checkedPlan(wrapper)).toBe('INTL');
  });

  it('"Obtener mi código" crea la suscripción y muestra la pantalla de pago', async () => {
    vi.mocked(createSubscription).mockResolvedValue({
      code: 'DD-ABCD-EFGH',
      status: 'pending',
      plan: 'INTL',
      amountUsd: '5.00',
      paypalMeUrl: 'https://paypal.me/dreamduel/5.00USD',
      paymentExpiresAt: '2026-12-11T00:00:00Z'
    });
    vi.mocked(getSubscription).mockResolvedValue(subscriptionState({ status: 'pending', plan: 'INTL' }));
    const { wrapper } = await mountView();

    await wrapper.find('input[type="email"]').setValue('yo@correo.com');
    await wrapper.find('form').trigger('submit');
    await flushPromises();

    expect(createSubscription).toHaveBeenCalledWith('INTL', expect.any(String), 'yo@correo.com');
    expect(wrapper.find('[data-testid="payment-code"]').text()).toBe('DD-ABCD-EFGH');
    expect(wrapper.text()).toContain('5.00 USD');
    const paypal = wrapper.find('a[href^="https://paypal.me"]');
    expect(paypal.attributes('target')).toBe('_blank');
    expect(paypal.attributes('rel')).toContain('noopener');
    expect(wrapper.text()).toContain('Bienes y servicios');
  });

  it('no envía un email con formato inválido', async () => {
    const { wrapper } = await mountView();

    await wrapper.find('input[type="email"]').setValue('no-es-email');
    await wrapper.find('form').trigger('submit');

    expect(createSubscription).not.toHaveBeenCalled();
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
  });

  it('"Ya tengo un código" normaliza, verifica y lleva a /account', async () => {
    vi.mocked(getSubscription).mockResolvedValue(subscriptionState());
    const { wrapper, router } = await mountView('/subscribe?tab=code');

    const input = wrapper.find('#panel-code input');
    await input.setValue('dd abcd efgh');
    expect((input.element as HTMLInputElement).value).toBe('DD-ABCD-EFGH');
    await wrapper.find('#panel-code form').trigger('submit');
    await flushPromises();

    expect(getSubscription).toHaveBeenCalledWith('DD-ABCD-EFGH');
    expect(router.currentRoute.value.name).toBe('account');
  });

  it('"Ya tengo un código" muestra el error si no existe', async () => {
    const { ApiError } = await import('@/services/api');
    vi.mocked(getSubscription).mockRejectedValue(new ApiError(404, 'SUBSCRIPTION_NOT_FOUND', 'x'));
    const { wrapper, router } = await mountView('/subscribe?tab=code');

    await wrapper.find('#panel-code input').setValue('DD-ABCD-EFGH');
    await wrapper.find('#panel-code form').trigger('submit');
    await flushPromises();

    expect(wrapper.text()).toContain('No encontramos ninguna suscripción con ese código.');
    expect(router.currentRoute.value.name).toBe('subscribe');
  });
});
