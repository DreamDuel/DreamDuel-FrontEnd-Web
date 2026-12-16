import { describe, expect, it } from 'vitest';
import i18n from '@/i18n';
import { SUPPORT_EMAIL } from '@/config';
import { ApiError } from '@/services/api';
import { generationErrorMessage } from './generationErrors';
import { nextLimaMidnight } from './format';

const t = (key: string, params?: Record<string, unknown>) => i18n.global.t(key, params ?? {});

describe('generationErrorMessage', () => {
  it('DAILY_LIMIT_REACHED muestra el límite y la hora de reinicio en la zona del usuario', () => {
    i18n.global.locale.value = 'es';
    const message = generationErrorMessage(new ApiError(429, 'DAILY_LIMIT_REACHED', 'raw'), {
      t,
      locale: 'es',
      usage: { used: 20, limit: 20, resetsAt: '2026-12-10T05:00:00Z' },
      dailyLimit: 20,
      timeZone: 'America/Lima'
    });

    expect(message).toBe('Alcanzaste tus 20 imágenes de hoy; se reinicia a las 00:00.');
  });

  it('usa la zona horaria indicada (p. ej. Madrid ve las 06:00)', () => {
    const message = generationErrorMessage(new ApiError(429, 'DAILY_LIMIT_REACHED', 'raw'), {
      t,
      locale: 'es',
      usage: { used: 20, limit: 20, resetsAt: '2026-12-10T05:00:00Z' },
      dailyLimit: 20,
      timeZone: 'Europe/Madrid'
    });

    expect(message).toContain('06:00');
  });

  it('sin uso conocido calcula la próxima medianoche de Lima', () => {
    expect(nextLimaMidnight(new Date('2026-12-09T23:30:00Z')).toISOString()).toBe('2026-12-10T05:00:00.000Z');
    expect(nextLimaMidnight(new Date('2026-12-10T04:59:00Z')).toISOString()).toBe('2026-12-10T05:00:00.000Z');
    expect(nextLimaMidnight(new Date('2026-12-10T05:00:00Z')).toISOString()).toBe('2026-12-11T05:00:00.000Z');
  });

  it('DEVICE_LIMIT explica el máximo y cómo contactar a soporte', () => {
    i18n.global.locale.value = 'es';
    const message = generationErrorMessage(new ApiError(403, 'DEVICE_LIMIT', 'raw'), {
      t,
      locale: 'es',
      usage: null,
      dailyLimit: 20
    });

    expect(message).toContain('3 dispositivos');
    expect(message).toContain(SUPPORT_EMAIL);
  });

  it('el resto usa el mapa de errores, nunca el texto del servidor', () => {
    i18n.global.locale.value = 'es';
    const message = generationErrorMessage(new ApiError(502, 'GENERATION_FAILED', 'Modal exploded'), {
      t,
      locale: 'es',
      usage: null,
      dailyLimit: 20
    });

    expect(message).toContain('No se descontó de tu cupo');
    expect(message).not.toContain('Modal');
  });
});
