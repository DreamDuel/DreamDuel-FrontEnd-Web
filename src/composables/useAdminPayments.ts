import { onScopeDispose, ref, shallowRef, watch } from 'vue';
import { ApiError } from '@/services/api';
import { approvePayment, listPayments, rejectPayment } from '@/services/admin';
import type { AdminPayment, ApprovePaymentRequest } from '@/services/types';
import { useAdminSession } from './useAdminSession';

export const ADMIN_REFRESH_MS = 60_000;
const BASE_TITLE = 'Admin · DreamDuel';

const toApiError = (err: unknown) => (err instanceof ApiError ? err : new ApiError(0, 'UNKNOWN', String(err)));

/** Pagos pendientes: se refrescan cada 60 s y el título de la pestaña muestra cuántos hay */
export function useAdminPayments() {
  const session = useAdminSession();
  const items = shallowRef<AdminPayment[]>([]);
  const total = ref(0);
  const loading = ref(false);
  const error = shallowRef<ApiError | null>(null);

  async function refresh() {
    loading.value = true;
    try {
      const page = await session.run((token) => listPayments(token, { status: 'pending', limit: 200 }));
      items.value = page.items;
      total.value = page.total;
      error.value = null;
    } catch (err) {
      error.value = toApiError(err);
    } finally {
      loading.value = false;
    }
  }

  async function approve(paymentId: string, body: ApprovePaymentRequest) {
    const result = await session.run((token) => approvePayment(token, paymentId, body));
    await refresh();
    return result;
  }

  async function reject(paymentId: string, note?: string) {
    const result = await session.run((token) => rejectPayment(token, paymentId, note));
    await refresh();
    return result;
  }

  const timer = setInterval(() => {
    if (session.isLoggedIn.value) void refresh();
  }, ADMIN_REFRESH_MS);

  watch(total, (count) => {
    document.title = count > 0 ? `(${count}) ${BASE_TITLE}` : BASE_TITLE;
  });

  onScopeDispose(() => clearInterval(timer));

  void refresh();

  return { items, total, loading, error, refresh, approve, reject };
}
