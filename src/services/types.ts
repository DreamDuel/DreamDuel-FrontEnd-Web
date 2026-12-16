// Tipos del contrato con el backend (ver ../DreamDuel-BackEnd-Web/app/schemas).
// Importes como texto con dos decimales ("4.50") y fechas en ISO 8601 con zona horaria.

export type PlanId = 'PE' | 'INTL';

export type SubscriptionStatus = 'pending' | 'active' | 'expired' | 'rejected' | 'cancelled';

export interface Plan {
  id: PlanId;
  priceUsd: string;
  display: string;
  label: string;
}

export interface PlansResponse {
  plans: Plan[];
  currency: string;
  dailyLimit: number;
  subscriptionDays: number;
  supportHours: string;
  estimatedWait: string;
}

export interface Usage {
  used: number;
  limit: number;
  resetsAt: string;
}

/** Respuesta de POST /subscriptions y POST /subscriptions/{code}/renew */
export interface PaymentInstructions {
  code: string;
  status: SubscriptionStatus;
  plan: PlanId;
  amountUsd: string;
  paypalMeUrl: string | null;
  paymentExpiresAt: string;
}

export interface PendingPayment {
  amountUsd: string;
  paypalMeUrl: string | null;
  expiresAt: string;
}

export interface SubscriptionState {
  code: string;
  status: SubscriptionStatus;
  plan: PlanId;
  periodEnd: string | null;
  daysLeft: number;
  usage: Usage;
  pendingPayment: PendingPayment | null;
}

export interface UploadResponse {
  uploadId: string;
}

export interface GenerateRequest {
  subscriptionCode: string;
  sessionId: string;
  prompt: string;
  negativePrompt?: string;
  referenceImageId?: string;
}

export interface GenerateResponse {
  imageUrl: string;
  generationId: string;
  usage: Usage;
}

// ---- Admin ----

export type PaymentKind = 'new' | 'renewal';
export type PaymentStatus = 'pending' | 'approved' | 'rejected' | 'expired';

export interface Page<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface AdminPayment {
  id: string;
  code: string;
  plan: PlanId;
  kind: PaymentKind;
  status: PaymentStatus;
  amountUsd: string;
  amountReceivedUsd: string | null;
  paypalTxnId: string | null;
  contact: string | null;
  createdAt: string;
  ageMinutes: number;
  expiresAt: string;
  approvedAt: string | null;
}

export interface AdminSubscription {
  id: string;
  code: string;
  plan: PlanId;
  status: SubscriptionStatus;
  periodStart: string | null;
  periodEnd: string | null;
  contact: string | null;
  adminNote: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ApprovePaymentRequest {
  paypalTxnId: string;
  amountReceivedUsd: string;
  plan?: PlanId;
  note?: string;
}

export interface ManualSubscriptionRequest {
  plan: PlanId;
  days: number;
  note?: string;
  contact?: string;
}

export interface AdminStats {
  activeByPlan: Record<string, number>;
  revenueByDay: { day: string; amountUsd: string }[];
  revenueByMonth: { month: string; amountUsd: string }[];
  imagesByDay: { day: string; images: number }[];
  pendingPayments: number;
  expiringSoon: { code: string; plan: PlanId; periodEnd: string; contact: string | null }[];
}
