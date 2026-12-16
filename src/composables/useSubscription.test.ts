import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { effectScope, nextTick } from 'vue';
import { flushPromises } from '@vue/test-utils';
import { ApiError } from '@/services/api';
import { createSubscription, getSubscription } from '@/services/subscriptions';
import { setVisibility, subscriptionState } from '@/test/helpers';
import {
  POLL_INTERVAL_MS,
  SUBSCRIPTION_STORAGE_KEY,
  resetSubscriptionStore,
  useSubscription,
  useSubscriptionSync
} from './useSubscription';

vi.mock('@/services/subscriptions', () => ({
  getPlans: vi.fn(),
  createSubscription: vi.fn(),
  getSubscription: vi.fn(),
  renewSubscription: vi.fn()
}));

const getMock = vi.mocked(getSubscription);
const createMock = vi.mocked(createSubscription);
const CODE = 'DD-ABCD-EFGH';

const storeCode = (code: string) => localStorage.setItem(SUBSCRIPTION_STORAGE_KEY, JSON.stringify({ code }));

beforeEach(() => {
  localStorage.clear();
  resetSubscriptionStore();
  getMock.mockReset();
  createMock.mockReset();
  setVisibility('visible');
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useSubscription: persistencia', () => {
  it('lee el código guardado con la clave versionada', () => {
    storeCode(CODE);
    expect(useSubscription().code.value).toBe(CODE);
  });

  it('ignora un código guardado con formato inválido', () => {
    storeCode('no-valido');
    expect(useSubscription().hasCode.value).toBe(false);
  });

  it('guarda el código al crear la suscripción', async () => {
    createMock.mockResolvedValue({
      code: CODE,
      status: 'pending',
      plan: 'PE',
      amountUsd: '4.50',
      paypalMeUrl: 'https://paypal.me/dd/4.50USD',
      paymentExpiresAt: '2026-12-11T00:00:00Z'
    });
    getMock.mockResolvedValue(subscriptionState({ status: 'pending' }));

    const sub = useSubscription();
    await sub.create('PE', 'yo@correo.com');

    expect(createMock).toHaveBeenCalledWith('PE', expect.any(String), 'yo@correo.com');
    expect(JSON.parse(localStorage.getItem(SUBSCRIPTION_STORAGE_KEY)!)).toEqual({ code: CODE });
    expect(sub.status.value).toBe('pending');
  });

  it('verifica un código normalizado y lo guarda', async () => {
    getMock.mockResolvedValue(subscriptionState());
    const sub = useSubscription();

    await sub.verifyCode(' dd abcd efgh ');

    expect(getMock).toHaveBeenCalledWith(CODE);
    expect(sub.code.value).toBe(CODE);
  });

  it('"olvidar" borra el código del dispositivo y el estado', async () => {
    storeCode(CODE);
    getMock.mockResolvedValue(subscriptionState());
    const sub = useSubscription();
    await sub.refresh();

    sub.forget();

    expect(sub.code.value).toBeNull();
    expect(sub.data.value).toBeNull();
    expect(localStorage.getItem(SUBSCRIPTION_STORAGE_KEY)).toBeNull();
  });

  it('olvida el código si el backend ya no lo reconoce', async () => {
    storeCode(CODE);
    getMock.mockRejectedValue(new ApiError(404, 'SUBSCRIPTION_NOT_FOUND', 'x'));
    const sub = useSubscription();

    await sub.refresh();

    expect(sub.hasCode.value).toBe(false);
    expect(sub.error.value?.code).toBe('SUBSCRIPTION_NOT_FOUND');
  });

  it('actualiza el cupo con el usage de /generate', async () => {
    storeCode(CODE);
    getMock.mockResolvedValue(subscriptionState());
    const sub = useSubscription();
    await sub.refresh();

    sub.applyUsage({ used: 20, limit: 20, resetsAt: '2026-12-10T05:00:00Z' });

    expect(sub.usage.value?.used).toBe(20);
    expect(sub.hasQuota.value).toBe(false);
  });
});

describe('useSubscriptionSync: polling', () => {
  const startSync = () => {
    const scope = effectScope();
    scope.run(() => useSubscriptionSync());
    return scope;
  };

  it('consulta cada 30 s mientras está pending y pasa a active', async () => {
    vi.useFakeTimers();
    storeCode(CODE);
    getMock.mockResolvedValue(subscriptionState({ status: 'pending', daysLeft: 0 }));
    const sub = useSubscription();

    const scope = startSync();
    await flushPromises();
    expect(getMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS);
    expect(getMock).toHaveBeenCalledTimes(2);

    getMock.mockResolvedValue(subscriptionState({ status: 'active' }));
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS);
    expect(sub.status.value).toBe('active');
    expect(sub.justActivated.value).toBe(true);

    // Activa: ya no hay polling
    await nextTick();
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 3);
    expect(getMock).toHaveBeenCalledTimes(3);
    scope.stop();
  });

  it('pausa el polling con la pestaña oculta y refresca al volver', async () => {
    vi.useFakeTimers();
    storeCode(CODE);
    getMock.mockResolvedValue(subscriptionState({ status: 'pending' }));

    const scope = startSync();
    await flushPromises();
    expect(getMock).toHaveBeenCalledTimes(1);

    setVisibility('hidden');
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 4);
    expect(getMock).toHaveBeenCalledTimes(1);

    setVisibility('visible');
    await flushPromises();
    expect(getMock).toHaveBeenCalledTimes(2);

    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS);
    expect(getMock).toHaveBeenCalledTimes(3);
    scope.stop();
  });

  it('con la suscripción activa solo refresca al volver a la pestaña', async () => {
    vi.useFakeTimers();
    storeCode(CODE);
    getMock.mockResolvedValue(subscriptionState({ status: 'active' }));

    const scope = startSync();
    await flushPromises();
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 3);
    expect(getMock).toHaveBeenCalledTimes(1);

    setVisibility('hidden');
    setVisibility('visible');
    await flushPromises();
    expect(getMock).toHaveBeenCalledTimes(2);
    scope.stop();
  });

  it('deja de consultar al olvidar el código', async () => {
    vi.useFakeTimers();
    storeCode(CODE);
    getMock.mockResolvedValue(subscriptionState({ status: 'pending' }));
    const sub = useSubscription();

    const scope = startSync();
    await flushPromises();
    sub.forget();
    await nextTick();
    await vi.advanceTimersByTimeAsync(POLL_INTERVAL_MS * 3);

    expect(getMock).toHaveBeenCalledTimes(1);
    scope.stop();
  });
});
