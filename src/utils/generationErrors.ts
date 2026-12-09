import { MAX_DEVICES, SUPPORT_EMAIL } from '@/config';
import type { ApiError } from '@/services/api';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';
import type { Usage } from '@/services/types';
import { formatTime, nextLimaMidnight } from './format';

type Translate = (key: string, params?: Record<string, unknown>) => string;

export interface GenerationErrorContext {
  t: Translate;
  locale: string;
  usage: Usage | null;
  /** Límite diario de /api/plans, por si todavía no tenemos el uso */
  dailyLimit: number | null;
  /** Zona horaria para la hora de reinicio (por defecto, la del usuario) */
  timeZone?: string;
  now?: Date;
}

/** Mensaje para un error de generación, con los datos que hacen falta (hora de reinicio, dispositivos...) */
export function generationErrorMessage(error: ApiError, ctx: GenerationErrorContext): string {
  switch (error.code) {
    case 'DAILY_LIMIT_REACHED': {
      const resetsAt = ctx.usage?.resetsAt ?? nextLimaMidnight(ctx.now);
      const limit = ctx.usage?.limit ?? ctx.dailyLimit;
      const time = formatTime(resetsAt, ctx.locale, ctx.timeZone);
      return limit
        ? ctx.t('imageGenerator.errors.dailyLimit', { limit, time })
        : ctx.t('imageGenerator.errors.dailyLimitNoCount', { time });
    }
    case 'DEVICE_LIMIT':
      return ctx.t('imageGenerator.errors.deviceLimit', { max: MAX_DEVICES, email: SUPPORT_EMAIL });
    default:
      return ctx.t(errorMessageKey(error), ERROR_MESSAGE_PARAMS);
  }
}

/** Errores que indican que el estado de la suscripción cambió: hay que volver a pedirlo */
export const SUBSCRIPTION_STATE_ERRORS = new Set([
  'DAILY_LIMIT_REACHED',
  'PAYMENT_PENDING',
  'SUBSCRIPTION_EXPIRED',
  'SUBSCRIPTION_INVALID',
  'SUBSCRIPTION_NOT_FOUND'
]);
