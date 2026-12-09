import { apiRequest } from './api';
import type {
  AdminPayment,
  AdminStats,
  AdminSubscription,
  ApprovePaymentRequest,
  ManualSubscriptionRequest,
  Page,
  PaymentStatus,
  SubscriptionStatus
} from './types';

// Todas las rutas de /admin exigen Authorization: Bearer <ADMIN_TOKEN>

export interface PageQuery {
  limit?: number;
  offset?: number;
}

export function listPayments(token: string, query: PageQuery & { status?: PaymentStatus } = {}): Promise<Page<AdminPayment>> {
  return apiRequest<Page<AdminPayment>>('/admin/payments', { token, query: { status: 'pending', ...query } });
}

export function approvePayment(
  token: string,
  paymentId: string,
  body: ApprovePaymentRequest
): Promise<{ payment: AdminPayment; subscription: AdminSubscription }> {
  return apiRequest(`/admin/payments/${encodeURIComponent(paymentId)}/approve`, { method: 'POST', token, body });
}

export function rejectPayment(token: string, paymentId: string, note?: string): Promise<AdminPayment> {
  return apiRequest<AdminPayment>(`/admin/payments/${encodeURIComponent(paymentId)}/reject`, {
    method: 'POST',
    token,
    body: note?.trim() ? { note: note.trim() } : {}
  });
}

export function listSubscriptions(
  token: string,
  query: PageQuery & { status?: SubscriptionStatus | ''; q?: string } = {}
): Promise<Page<AdminSubscription>> {
  return apiRequest<Page<AdminSubscription>>('/admin/subscriptions', { token, query: { ...query, q: query.q?.trim() } });
}

export function createManualSubscription(token: string, body: ManualSubscriptionRequest): Promise<AdminSubscription> {
  return apiRequest<AdminSubscription>('/admin/subscriptions/manual', { method: 'POST', token, body });
}

export function extendSubscription(token: string, code: string, days: number): Promise<AdminSubscription> {
  return apiRequest<AdminSubscription>(`/admin/subscriptions/${encodeURIComponent(code)}/extend`, {
    method: 'POST',
    token,
    body: { days }
  });
}

export function cancelSubscription(token: string, code: string): Promise<AdminSubscription> {
  return apiRequest<AdminSubscription>(`/admin/subscriptions/${encodeURIComponent(code)}/cancel`, { method: 'POST', token, body: {} });
}

export function resetDevices(token: string, code: string): Promise<{ removed: number }> {
  return apiRequest<{ removed: number }>(`/admin/subscriptions/${encodeURIComponent(code)}/reset-devices`, {
    method: 'POST',
    token,
    body: {}
  });
}

export function getStats(token: string): Promise<AdminStats> {
  return apiRequest<AdminStats>('/admin/stats', { token });
}
