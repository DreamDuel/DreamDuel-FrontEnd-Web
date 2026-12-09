import { describe, expect, it } from 'vitest';
import { isValidCode, maskCode, normalizeCode, preselectPlan } from './subscriptionCode';

describe('normalizeCode', () => {
  it.each([
    ['dd-abcd-efgh', 'DD-ABCD-EFGH'],
    [' DD ABCD EFGH ', 'DD-ABCD-EFGH'],
    ['ddabcdefgh', 'DD-ABCD-EFGH'],
    ['ABCDEFGH', 'DD-ABCD-EFGH'],
    ['dd_ab', 'DD-AB'],
    ['d', 'D'],
    ['', ''],
    ['DD-ABCD-EFGH-XYZ', 'DD-ABCD-EFGH']
  ])('%s -> %s', (raw, expected) => {
    expect(normalizeCode(raw)).toBe(expected);
  });
});

describe('isValidCode', () => {
  it('acepta el alfabeto del backend y rechaza 0, O, 1 e I', () => {
    expect(isValidCode('DD-AB23-XY99')).toBe(true);
    expect(isValidCode('DD-AB0O-XY99')).toBe(false);
    expect(isValidCode('DD-AB1I-XY99')).toBe(false);
    expect(isValidCode('DD-ABC-XY99')).toBe(false);
  });
});

describe('maskCode', () => {
  it('oculta el bloque central', () => {
    expect(maskCode('DD-ABCD-EFGH')).toBe('DD-****-EFGH');
  });
});

describe('preselectPlan', () => {
  it('usa ?plan= si es válido, sin importar mayúsculas', () => {
    expect(preselectPlan('intl', 'America/Lima', ['es-PE'])).toBe('INTL');
    expect(preselectPlan('PE', 'Europe/Madrid', ['es-ES'])).toBe('PE');
  });

  it('elige PE por zona horaria de Lima o idioma es-PE', () => {
    expect(preselectPlan(undefined, 'America/Lima', ['en-US'])).toBe('PE');
    expect(preselectPlan('otro', 'America/Bogota', ['es-PE', 'es'])).toBe('PE');
  });

  it('elige INTL en el resto de casos', () => {
    expect(preselectPlan(undefined, 'America/Mexico_City', ['es-MX'])).toBe('INTL');
  });
});
