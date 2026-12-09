import { ref, shallowRef } from 'vue';
import { ApiError } from '@/services/api';
import { cancelSubscription, extendSubscription, listSubscriptions, resetDevices } from '@/services/admin';
import type { AdminSubscription, SubscriptionStatus } from '@/services/types';
import { useAdminSession } from './useAdminSession';

const PAGE_SIZE = 50;

/** Búsqueda de suscripciones por código o contacto, con filtro por estado y paginación */
export function useAdminSubscriptions() {
  const session = useAdminSession();
  const query = ref('');
  const status = ref<SubscriptionStatus | ''>('');
  const items = shallowRef<AdminSubscription[]>([]);
  const total = ref(0);
  const loading = ref(false);
  const error = shallowRef<ApiError | null>(null);

  async function search(append = false) {
    loading.value = true;
    try {
      const page = await session.run((token) =>
        listSubscriptions(token, {
          q: query.value,
          status: status.value || undefined,
          limit: PAGE_SIZE,
          offset: append ? items.value.length : 0
        })
      );
      items.value = append ? [...items.value, ...page.items] : page.items;
      total.value = page.total;
      error.value = null;
    } catch (err) {
      error.value = err instanceof ApiError ? err : new ApiError(0, 'UNKNOWN', String(err));
    } finally {
      loading.value = false;
    }
  }

  /** Sustituye una fila por la versión que devuelve la API */
  function replace(updated: AdminSubscription) {
    items.value = items.value.map((item) => (item.code === updated.code ? updated : item));
  }

  async function extend(code: string, days: number) {
    replace(await session.run((token) => extendSubscription(token, code, days)));
  }

  async function cancel(code: string) {
    replace(await session.run((token) => cancelSubscription(token, code)));
  }

  async function reset(code: string): Promise<number> {
    const { removed } = await session.run((token) => resetDevices(token, code));
    return removed;
  }

  return { query, status, items, total, loading, error, search, loadMore: () => search(true), extend, cancel, reset };
}
