import { CLIENT_ERROR_CODES, isApiError } from './api';
import { SUPPORT_EMAIL } from '@/config';

/**
 * Parámetros que reciben todos los mensajes de error: así cualquiera puede citar {email} de soporte.
 * Úsalo siempre al traducir: t(errorMessageKey(err), ERROR_MESSAGE_PARAMS).
 */
export const ERROR_MESSAGE_PARAMS: Readonly<{ email: string }> = Object.freeze({ email: SUPPORT_EMAIL });

/**
 * Códigos de error con mensaje propio en i18n (errors.<CODE>).
 * Salen del backend (app/core/errors.py y las rutas) más los que genera el cliente.
 * Cualquier otro código usa errors.GENERIC: nunca se muestra el message crudo del servidor.
 */
export const KNOWN_ERROR_CODES = [
  // Validación y contenido
  'VALIDATION_ERROR',
  'CONTENT_NOT_ALLOWED',
  'INVALID_CODE',
  // Suscripción
  'SUBSCRIPTION_NOT_FOUND',
  'PAYMENT_PENDING',
  'SUBSCRIPTION_EXPIRED',
  'SUBSCRIPTION_INVALID',
  'DEVICE_LIMIT',
  'PAYMENTS_NOT_CONFIGURED',
  // Generación
  'DAILY_LIMIT_REACHED',
  'TOO_MANY_CONCURRENT',
  'GENERATION_FAILED',
  'SERVICE_NOT_CONFIGURED',
  'REFERENCE_IMAGE_NOT_FOUND',
  'INVALID_UPLOAD_ID',
  // Uploads
  'FILE_TOO_LARGE',
  'UNSUPPORTED_IMAGE',
  'IMAGE_TOO_LARGE',
  'EMPTY_FILE',
  'REQUEST_TOO_LARGE',
  // Generales
  'RATE_LIMITED',
  'INTERNAL_ERROR',
  // Administración
  'UNAUTHORIZED',
  'ADMIN_DISABLED',
  'PAYMENT_NOT_FOUND',
  'PAYMENT_NOT_PENDING',
  'TXN_ALREADY_USED',
  'AMOUNT_MISMATCH',
  'SUBSCRIPTION_INVALID_STATE',
  // Cliente
  ...CLIENT_ERROR_CODES
] as const;

export type KnownErrorCode = (typeof KNOWN_ERROR_CODES)[number];

const KNOWN = new Set<string>(KNOWN_ERROR_CODES);

export const isKnownErrorCode = (code: string): code is KnownErrorCode => KNOWN.has(code);

/** Código del error, o UNKNOWN si no es un ApiError */
export const errorCodeOf = (err: unknown): string => (isApiError(err) ? err.code : 'UNKNOWN');

/** Clave i18n del mensaje para un error cualquiera */
export function errorMessageKey(err: unknown): string {
  const code = typeof err === 'string' ? err : errorCodeOf(err);
  return isKnownErrorCode(code) ? `errors.${code}` : 'errors.GENERIC';
}
