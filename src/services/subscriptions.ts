import { apiRequest } from './api';
import type { PaymentInstructions, PlanId, PlansResponse, SubscriptionState } from './types';

/** Planes, precios y condiciones (los precios nunca se escriben en el frontend) */
export function getPlans(): Promise<PlansResponse> {
  return apiRequest<PlansResponse>('/plans');
}

/** Crea una suscripción pendiente y devuelve cómo pagarla */
export function createSubscription(plan: PlanId, sessionId: string, contact?: string): Promise<PaymentInstructions> {
  const body: { plan: PlanId; sessionId: string; contact?: string } = { plan, sessionId };
  if (contact?.trim()) body.contact = contact.trim();
  return apiRequest<PaymentInstructions>('/subscriptions', { method: 'POST', body });
}

/** Estado, días restantes, cupo del día y pago pendiente */
export function getSubscription(code: string): Promise<SubscriptionState> {
  return apiRequest<SubscriptionState>(`/subscriptions/${encodeURIComponent(code)}`);
}

/** Pide (o recupera) el pago pendiente de renovación. Se paga con el mismo código */
export function renewSubscription(code: string, plan?: PlanId): Promise<PaymentInstructions> {
  return apiRequest<PaymentInstructions>(`/subscriptions/${encodeURIComponent(code)}/renew`, {
    method: 'POST',
    body: plan ? { plan } : {}
  });
}
