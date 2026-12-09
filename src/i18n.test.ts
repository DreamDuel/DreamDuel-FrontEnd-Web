import { describe, expect, it } from 'vitest';
import en from './locales/en';
import es from './locales/es';

/** Lista todas las claves (a.b.c) de un objeto de mensajes */
function keysOf(messages: object, prefix = ''): string[] {
  return Object.entries(messages).flatMap(([key, value]) =>
    value && typeof value === 'object' ? keysOf(value, `${prefix}${key}.`) : [`${prefix}${key}`]
  );
}

function valuesOf(messages: object): string[] {
  return Object.values(messages).flatMap((value) => (value && typeof value === 'object' ? valuesOf(value) : [value]));
}

describe('locales', () => {
  it('es y en tienen exactamente las mismas claves', () => {
    expect(keysOf(en).sort()).toEqual(keysOf(es).sort());
  });

  it.each([
    ['es', es],
    ['en', en]
  ])('%s no tiene textos vacíos ni caracteres especiales de vue-i18n sin escapar', (_locale, messages) => {
    for (const value of valuesOf(messages)) {
      expect(typeof value).toBe('string');
      expect(value.trim()).not.toBe('');
      // La arroba inicia un mensaje enlazado y la barra vertical separa plurales.
      // Se permiten como literal de vue-i18n: {'@'}
      expect(value.replace(/\{'[^']*'\}/g, '')).not.toMatch(/[@|]/);
    }
  });
});
