import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { enableAutoUnmount, flushPromises } from '@vue/test-utils';
import AdminView from './AdminView.vue';
import { ADMIN_TOKEN_KEY, resetAdminSession } from '@/composables/useAdminSession';
import { ApiError } from '@/services/api';
import { approvePayment, createManualSubscription, getStats, listPayments } from '@/services/admin';
import type { AdminPayment } from '@/services/types';
import { mountWithApp } from '@/test/helpers';

vi.mock('@/services/admin', () => ({
  listPayments: vi.fn(),
  approvePayment: vi.fn(),
  rejectPayment: vi.fn(),
  listSubscriptions: vi.fn(),
  createManualSubscription: vi.fn(),
  extendSubscription: vi.fn(),
  cancelSubscription: vi.fn(),
  resetDevices: vi.fn(),
  getStats: vi.fn()
}));

const PAYMENT: AdminPayment = {
  id: 'p-1',
  code: 'DD-ABCD-EFGH',
  plan: 'PE',
  kind: 'new',
  status: 'pending',
  amountUsd: '4.50',
  amountReceivedUsd: null,
  paypalTxnId: null,
  contact: 'cliente@correo.com',
  createdAt: '2026-12-09T10:00:00Z',
  ageMinutes: 135,
  expiresAt: '2026-12-11T10:00:00Z',
  approvedAt: null
};

const mountAdmin = () => mountWithApp(AdminView, { path: '/admin' });
const byText = (root: ParentNode, selector: string, text: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(selector)).find((el) => el.textContent?.trim().startsWith(text));

enableAutoUnmount(afterEach);

beforeEach(() => {
  sessionStorage.clear();
  document.body.innerHTML = '';
  resetAdminSession();
  vi.mocked(listPayments).mockReset().mockResolvedValue({ items: [PAYMENT], total: 1, limit: 200, offset: 0 });
  vi.mocked(approvePayment).mockReset();
  vi.mocked(createManualSubscription).mockReset();
  vi.mocked(getStats).mockReset();
});

describe('AdminView', () => {
  it('sin token muestra el login y entra con un token válido', async () => {
    vi.mocked(getStats).mockResolvedValue({} as never);
    const { wrapper } = await mountAdmin();

    expect(wrapper.find('#admin-token').exists()).toBe(true);
    await wrapper.find('#admin-token').setValue('  token-largo-de-admin  ');
    await wrapper.find('form').trigger('submit');
    await flushPromises();

    expect(getStats).toHaveBeenCalledWith('token-largo-de-admin');
    expect(sessionStorage.getItem(ADMIN_TOKEN_KEY)).toBe('token-largo-de-admin');
    expect(localStorage.getItem(ADMIN_TOKEN_KEY)).toBeNull();
    expect(wrapper.text()).toContain('DD-ABCD-EFGH');
  });

  it('un 401 devuelve al login y borra el token', async () => {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, 'token-viejo');
    vi.mocked(listPayments).mockRejectedValue(new ApiError(401, 'UNAUTHORIZED', 'bad token'));

    const { wrapper } = await mountAdmin();
    await flushPromises();

    expect(wrapper.find('#admin-token').exists()).toBe(true);
    expect(sessionStorage.getItem(ADMIN_TOKEN_KEY)).toBeNull();
  });

  it('muestra los pagos pendientes y el contador en el título', async () => {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, 'token');
    const { wrapper } = await mountAdmin();

    const card = wrapper.find('[data-testid="payment-card"]');
    expect(card.text()).toContain('DD-ABCD-EFGH');
    expect(card.text()).toContain('4.50 USD');
    expect(card.text()).toContain('hace 2 h 15 min');
    expect(card.text()).toContain('cliente@correo.com');
    expect(document.title).toBe('(1) Admin · DreamDuel');
  });

  it('aprobar exige el ID de transacción y el monto recibido', async () => {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, 'token');
    vi.mocked(approvePayment).mockResolvedValue({} as never);
    const { wrapper } = await mountAdmin();

    await wrapper.find('[data-testid="payment-card"] button').trigger('click');
    await flushPromises();
    const form = document.body.querySelector<HTMLFormElement>('[data-testid="approve-form"]')!;
    const txn = form.querySelector<HTMLInputElement>('#approve-txn')!;
    const amount = form.querySelector<HTMLInputElement>('#approve-amount')!;

    // Sin ID de transacción
    form.dispatchEvent(new Event('submit'));
    await flushPromises();
    expect(form.textContent).toContain('El ID de transacción es obligatorio.');
    expect(approvePayment).not.toHaveBeenCalled();

    // Sin monto
    txn.value = '8ab12345cd678901e';
    txn.dispatchEvent(new Event('input'));
    amount.value = '';
    amount.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    await flushPromises();
    expect(form.textContent).toContain('El monto recibido es obligatorio.');
    expect(approvePayment).not.toHaveBeenCalled();

    // Con los dos
    amount.value = '4,5';
    amount.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    await flushPromises();
    expect(approvePayment).toHaveBeenCalledWith('token', 'p-1', {
      paypalTxnId: '8AB12345CD678901E',
      amountReceivedUsd: '4.50',
      plan: undefined,
      note: undefined
    });
  });

  it('crea una suscripción manual y muestra el código', async () => {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, 'token');
    vi.mocked(createManualSubscription).mockResolvedValue({
      id: 's-1',
      code: 'DD-MANU-AL23',
      plan: 'INTL',
      status: 'active',
      periodStart: null,
      periodEnd: null,
      contact: null,
      adminNote: null,
      createdAt: '',
      updatedAt: ''
    });
    const { wrapper } = await mountAdmin();

    byText(document.body, '[role="tab"]', 'Crear manual')!.click();
    await flushPromises();
    await wrapper.find('#manual-plan').setValue('INTL');
    await wrapper.find('#manual-days').setValue(15);
    await wrapper.find('#manual-note').setValue('Compensación');
    await wrapper.find('[data-testid="manual-form"]').trigger('submit');
    await flushPromises();

    expect(createManualSubscription).toHaveBeenCalledWith('token', { plan: 'INTL', days: 15, note: 'Compensación', contact: undefined });
    expect(wrapper.find('[data-testid="manual-code"]').text()).toBe('DD-MANU-AL23');
  });

  it('no deja crear una suscripción manual con días fuera de rango', async () => {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, 'token');
    const { wrapper } = await mountAdmin();

    byText(document.body, '[role="tab"]', 'Crear manual')!.click();
    await flushPromises();
    await wrapper.find('#manual-days').setValue(400);
    await wrapper.find('[data-testid="manual-form"]').trigger('submit');
    await flushPromises();

    expect(createManualSubscription).not.toHaveBeenCalled();
    expect(wrapper.text()).toContain('entre 1 y 365');
  });
});
