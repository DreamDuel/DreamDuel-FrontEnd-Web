import { computed, ref, shallowRef } from 'vue';
import { ApiError } from '@/services/api';
import { getPlans } from '@/services/subscriptions';
import type { Plan, PlanId, PlansResponse } from '@/services/types';

// Estado compartido por toda la app: los planes se piden una sola vez
const data = shallowRef<PlansResponse | null>(null);
const loading = ref(false);
const error = shallowRef<ApiError | null>(null);
let inflight: Promise<void> | null = null;

function load(): Promise<void> {
  if (inflight) return inflight;
  loading.value = true;
  error.value = null;
  inflight = getPlans()
    .then((response) => {
      data.value = response;
    })
    .catch((err) => {
      error.value = err instanceof ApiError ? err : new ApiError(0, 'UNKNOWN', String(err));
    })
    .finally(() => {
      loading.value = false;
      inflight = null;
    });
  return inflight;
}

/** Solo para tests */
export function resetPlansStore() {
  data.value = null;
  loading.value = false;
  error.value = null;
  inflight = null;
}

/** Planes de GET /api/plans, cargados bajo demanda y compartidos */
export function usePlans() {
  if (!data.value && !inflight && !error.value) void load();

  const plans = computed<Plan[]>(() => data.value?.plans ?? []);
  const planById = (id: PlanId | null | undefined) => plans.value.find((plan) => plan.id === id) ?? null;
  /** El plan más barato, para "Suscríbete desde S/15/mes" */
  const cheapest = computed(() =>
    plans.value.reduce<Plan | null>((min, plan) => (!min || Number(plan.priceUsd) < Number(min.priceUsd) ? plan : min), null)
  );

  return {
    data,
    plans,
    loading,
    error,
    cheapest,
    dailyLimit: computed(() => data.value?.dailyLimit ?? null),
    subscriptionDays: computed(() => data.value?.subscriptionDays ?? null),
    supportHours: computed(() => data.value?.supportHours ?? ''),
    estimatedWait: computed(() => data.value?.estimatedWait ?? ''),
    planById,
    reload: load
  };
}
