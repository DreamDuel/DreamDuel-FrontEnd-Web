import { describe, expect, it } from 'vitest';
import en from '@/locales/en';
import es from '@/locales/es';
import { ApiError } from './api';
import { KNOWN_ERROR_CODES, errorMessageKey } from './errors';

// Todos los códigos que el backend puede devolver (app/**/*.py, AppError(..., "CODE", ...))
const BACKEND_CODES = [
  'VALIDATION_ERROR',
  'CONTENT_NOT_ALLOWED',
  'INVALID_CODE',
  'SUBSCRIPTION_NOT_FOUND',
  'PAYMENT_PENDING',
  'SUBSCRIPTION_EXPIRED',
  'SUBSCRIPTION_INVALID',
  'DEVICE_LIMIT',
  'DAILY_LIMIT_REACHED',
  'TOO_MANY_CONCURRENT',
  'GENERATION_FAILED',
  'REFERENCE_IMAGE_NOT_FOUND',
  'RATE_LIMITED',
  'PAYMENTS_NOT_CONFIGURED',
  'SERVICE_NOT_CONFIGURED',
  'INVALID_UPLOAD_ID',
  'FILE_TOO_LARGE',
  'UNSUPPORTED_IMAGE',
  'IMAGE_TOO_LARGE',
  'EMPTY_FILE',
  'REQUEST_TOO_LARGE',
  'INTERNAL_ERROR',
  'UNAUTHORIZED',
  'ADMIN_DISABLED',
  'PAYMENT_NOT_FOUND',
  'PAYMENT_NOT_PENDING',
  'TXN_ALREADY_USED',
  'AMOUNT_MISMATCH',
  'SUBSCRIPTION_INVALID_STATE'
];

describe('mapa de errores', () => {
  it('incluye todos los códigos del backend', () => {
    for (const code of BACKEND_CODES) expect(KNOWN_ERROR_CODES).toContain(code);
  });

  it.each([
    ['es', es],
    ['en', en]
  ])('tiene un mensaje en %s para cada código y uno genérico', (_locale, messages) => {
    const errors = messages.errors as Record<string, string>;
    expect(errors.GENERIC).toBeTruthy();
    for (const code of KNOWN_ERROR_CODES) expect(errors[code], code).toBeTruthy();
  });

  it('devuelve la clave del código conocido', () => {
    expect(errorMessageKey(new ApiError(429, 'DAILY_LIMIT_REACHED', 'raw'))).toBe('errors.DAILY_LIMIT_REACHED');
    expect(errorMessageKey('DEVICE_LIMIT')).toBe('errors.DEVICE_LIMIT');
  });

  it('usa el genérico para códigos desconocidos y errores que no son de la API', () => {
    expect(errorMessageKey(new ApiError(418, 'I_AM_A_TEAPOT', 'raw'))).toBe('errors.GENERIC');
    expect(errorMessageKey(new ApiError(502, 'HTTP_502', 'raw'))).toBe('errors.GENERIC');
    expect(errorMessageKey(new Error('boom'))).toBe('errors.GENERIC');
  });
});
