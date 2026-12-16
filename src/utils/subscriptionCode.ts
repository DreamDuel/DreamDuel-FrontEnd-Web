import type { PlanId } from '@/services/types';

/** Formato del backend (app/services/codes.py): sin 0/O ni 1/I */
export const CODE_PATTERN = /^DD-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;

/** Largo del código con guiones: DD-XXXX-XXXX */
export const CODE_LENGTH = 12;

/**
 * Normaliza lo que escribe o pega el usuario: mayúsculas, sin espacios y con los guiones en su sitio.
 * Acepta el código con o sin el prefijo DD ("ddab cd-efgh" -> "DD-ABCD-EFGH").
 */
export function normalizeCode(raw: string): string {
  const chars = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!chars || 'DD'.startsWith(chars)) return chars;
  const body = (chars.startsWith('DD') ? chars.slice(2) : chars).slice(0, 8);
  return ['DD', body.slice(0, 4), body.slice(4)].filter(Boolean).join('-');
}

export const isValidCode = (code: string): boolean => CODE_PATTERN.test(code);

/** Oculta la parte central del código: DD-****-XXXX */
export const maskCode = (code: string): string => code.replace(/^DD-[A-Z0-9]{4}-/, 'DD-****-');

/**
 * Plan sugerido: el de ?plan= si es válido; si no, PE para quien está en Perú
 * (zona horaria America/Lima o idioma es-PE) e INTL para el resto.
 */
export function preselectPlan(
  queryPlan: unknown,
  timeZone: string | undefined = Intl.DateTimeFormat().resolvedOptions().timeZone,
  languages: readonly string[] = typeof navigator === 'undefined' ? [] : navigator.languages ?? [navigator.language]
): PlanId {
  const fromQuery = typeof queryPlan === 'string' ? queryPlan.toUpperCase() : '';
  if (fromQuery === 'PE' || fromQuery === 'INTL') return fromQuery;
  const inPeru = timeZone === 'America/Lima' || languages.some((lang) => lang?.toLowerCase() === 'es-pe');
  return inPeru ? 'PE' : 'INTL';
}
