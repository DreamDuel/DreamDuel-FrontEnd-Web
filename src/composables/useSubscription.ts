import { computed, onScopeDispose, reactive, watch } from 'vue';
import i18n from '@/i18n';
import { ApiError, isApiError } from '@/services/api';
import { createSubscription, getSubscription, renewSubscription } from '@/services/subscriptions';
import type { PaymentInstructions, PlanId, SubscriptionState, Usage } from '@/services/types';
import { getSessionId } from '@/utils/session';
import { readStorage, writeStorage } from '@/utils/storage';
import { isValidCode, normalizeCode } from '@/utils/subscriptionCode';

export const SUBSCRIPTION_STORAGE_KEY = 'dreamduel_subscription_v1';
export const POLL_INTERVAL_MS = 30_000;

interface StoredSubscription {
  code: string;
}

interface Store {
  initialized: boolean;
  code: string | null;
  data: SubscriptionState | null;
  loading: boolean;
  error: ApiError | null;
  /** Se acaba de activar (o renovar) mientras el usuario esperaba */
  justActivated: boolean;
}

// Estado único para toda la app: la suscripción es una sola por dispositivo
const store = reactive<Store>({
  initialized: false,
  code: null,
  data: null,
  loading: false,
  error: null,
  justActivated: false
});
let inflight: Promise<void> | null = null;

function readStoredCode(): string | null {
  try {
    const parsed = JSON.parse(readStorage(localStorage, SUBSCRIPTION_STORAGE_KEY) ?? 'null') as StoredSubscription | null;
    const code = parsed?.code ? normalizeCode(parsed.code) : '';
    return isValidCode(code) ? code : null;
  } catch {
    return null;
  }
}

function init() {
  if (store.initialized) return;
  store.initialized = true;
  store.code = readStoredCode();
}

function saveCode(code: string | null) {
  store.code = code;
  writeStorage(localStorage, SUBSCRIPTION_STORAGE_KEY, code ? JSON.stringify({ code } satisfies StoredSubscription) : null);
}

function toApiError(err: unknown): ApiError {
  return err instanceof ApiError ? err : new ApiError(0, 'UNKNOWN', String(err));
}

function notifyActivation() {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  try {
    const t = i18n.global.t;
    new Notification(t('subscription.notification.title'), { body: t('subscription.notification.body'), icon: '/Logo.png' });
  } catch {
    // Algunos navegadores móviles solo permiten notificaciones desde un service worker
  }
}

/** Detecta la activación (pending -> active) o una renovación aprobada */
function applyState(next: SubscriptionState) {
  const prev = store.data;
  const activated = prev?.status === 'pending' && next.status === 'active';
  const renewed =
    prev?.status === 'active' && next.status === 'active' && !!prev.pendingPayment && !next.pendingPayment &&
    (next.periodEnd ?? '') > (prev.periodEnd ?? '');
  store.data = next;
  if (activated || renewed) {
    store.justActivated = true;
    notifyActivation();
  }
}

function forget() {
  saveCode(null);
  store.data = null;
  store.error = null;
  store.justActivated = false;
}

/** Vuelve a pedir el estado. Si el código ya no existe, lo olvida */
function refresh(): Promise<void> {
  const code = store.code;
  if (!code) return Promise.resolve();
  if (inflight) return inflight;
  store.loading = true;
  inflight = getSubscription(code)
    .then((state) => {
      if (store.code !== code) return;
      store.error = null;
      applyState(state);
    })
    .catch((err) => {
      if (store.code !== code) return;
      if (isApiError(err, 'SUBSCRIPTION_NOT_FOUND') || isApiError(err, 'INVALID_CODE')) forget();
      store.error = toApiError(err);
    })
    .finally(() => {
      store.loading = false;
      inflight = null;
    });
  return inflight;
}

/** "Ya tengo un código": comprueba que exista y lo guarda */
async function verifyCode(raw: string): Promise<void> {
  const code = normalizeCode(raw);
  if (!isValidCode(code)) throw new ApiError(0, 'INVALID_CODE', 'Invalid code format');
  const state = await getSubscription(code);
  saveCode(state.code);
  store.error = null;
  store.justActivated = false;
  store.data = state;
}

/** Alta: guarda el código nuevo y devuelve las instrucciones de pago */
async function create(plan: PlanId, contact?: string): Promise<PaymentInstructions> {
  const instructions = await createSubscription(plan, getSessionId(), contact);
  saveCode(instructions.code);
  store.error = null;
  store.justActivated = false;
  store.data = null;
  await refresh();
  return instructions;
}

/** Renovación con el mismo código */
async function renew(plan?: PlanId): Promise<PaymentInstructions> {
  if (!store.code) throw new ApiError(0, 'SUBSCRIPTION_NOT_FOUND', 'No subscription code');
  const instructions = await renewSubscription(store.code, plan);
  await refresh();
  return instructions;
}

/** Actualiza el cupo con el `usage` que devuelve /generate */
function applyUsage(usage: Usage) {
  if (store.data) store.data = { ...store.data, usage };
}

/** Solo para tests */
export function resetSubscriptionStore() {
  Object.assign(store, { initialized: false, code: null, data: null, loading: false, error: null, justActivated: false });
  inflight = null;
}

/** Suscripción guardada en este dispositivo (código en localStorage, estado desde la API) */
export function useSubscription() {
  init();
  const data = computed(() => store.data);
  const usage = computed(() => store.data?.usage ?? null);

  return {
    code: computed(() => store.code),
    hasCode: computed(() => !!store.code),
    status: computed(() => store.data?.status ?? null),
    plan: computed(() => store.data?.plan ?? null),
    periodEnd: computed(() => store.data?.periodEnd ?? null),
    daysLeft: computed(() => store.data?.daysLeft ?? 0),
    usage,
    pendingPayment: computed(() => store.data?.pendingPayment ?? null),
    data,
    loading: computed(() => store.loading),
    error: computed(() => store.error),
    justActivated: computed(() => store.justActivated),
    isActive: computed(() => store.data?.status === 'active'),
    hasQuota: computed(() => !!usage.value && usage.value.used < usage.value.limit),
    refresh,
    verifyCode,
    create,
    renew,
    forget,
    applyUsage,
    acknowledgeActivation: () => {
      store.justActivated = false;
    }
  };
}

/**
 * Mantiene el estado al día. Se usa una sola vez, en App.vue.
 * - pending: polling cada 30 s mientras la pestaña está visible.
 * - active (y el resto): refresca al volver a la pestaña.
 */
export function useSubscriptionSync() {
  init();
  let timer: ReturnType<typeof setInterval> | undefined;

  const stop = () => {
    if (timer !== undefined) clearInterval(timer);
    timer = undefined;
  };

  const schedule = () => {
    stop();
    if (store.code && store.data?.status === 'pending' && document.visibilityState === 'visible') {
      timer = setInterval(() => void refresh(), POLL_INTERVAL_MS);
    }
  };

  const onVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      void refresh();
      schedule();
    } else {
      stop();
    }
  };

  watch(() => [store.code, store.data?.status] as const, schedule);
  document.addEventListener('visibilitychange', onVisibilityChange);
  if (store.code) void refresh();

  onScopeDispose(() => {
    stop();
    document.removeEventListener('visibilitychange', onVisibilityChange);
  });
}
