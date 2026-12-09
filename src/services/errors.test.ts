import { describe, expect, it } from 'vitest';
import en from '@/locales/en';
import es from '@/locales/es';
import { ApiError } from './api';
import { ERROR_MESSAGE_PARAMS, KNOWN_ERROR_CODES, errorMessageKey } from './errors';
import { SUPPORT_EMAIL } from '@/config';
import i18n from '@/i18n';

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

  it('los mensajes que mandan a soporte muestran el email configurado', () => {
    i18n.global.locale.value = 'es';
    const text = i18n.global.t(errorMessageKey(new ApiError(403, 'DEVICE_LIMIT', 'raw')), ERROR_MESSAGE_PARAMS);
    expect(text).toContain(SUPPORT_EMAIL);
    expect(i18n.global.t(errorMessageKey(new Error('boom')), ERROR_MESSAGE_PARAMS)).toContain(SUPPORT_EMAIL);
  });
});

describe('emails de contacto', () => {
  const sources = import.meta.glob(['/src/**/*.{ts,vue}', '!/src/**/*.test.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

  it('ningún archivo escribe un email a mano: todo sale de SUPPORT_EMAIL (VITE_SUPPORT_EMAIL)', () => {
    const offenders = Object.entries(sources)
      .filter(([file]) => file !== '/src/config.ts')
      .filter(([, source]) => /[\w.+-]+@[\w-]+\.[a-z]{2,}/i.test(source.replace(/\{'@'\}/g, '')))
      .map(([file]) => file);
    expect(offenders).toEqual([]);
  });
});
