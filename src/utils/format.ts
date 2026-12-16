/** Lima no tiene horario de verano: siempre UTC-5 (APP_TIMEZONE del backend) */
const LIMA_OFFSET_HOURS = -5;

/** Próximas 00:00 de Lima, cuando se reinicia el cupo (respaldo si no tenemos usage.resetsAt) */
export function nextLimaMidnight(now: Date = new Date()): Date {
  const lima = new Date(now.getTime() + LIMA_OFFSET_HOURS * 3_600_000);
  return new Date(Date.UTC(lima.getUTCFullYear(), lima.getUTCMonth(), lima.getUTCDate() + 1, -LIMA_OFFSET_HOURS));
}

const toDate = (value: string | Date) => (value instanceof Date ? value : new Date(value));

/** Hora local del usuario, p. ej. "00:00" o "12:00 a. m." según el idioma */
export function formatTime(value: string | Date, locale: string, timeZone?: string): string {
  return toDate(value).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', timeZone });
}

/** Fecha larga en el idioma del usuario, p. ej. "8 de enero de 2027" */
export function formatDate(value: string | Date, locale: string): string {
  return toDate(value).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Fecha y hora cortas, p. ej. "08/01/2027, 14:30" */
export function formatDateTime(value: string | Date, locale: string): string {
  return toDate(value).toLocaleString(locale, { dateStyle: 'short', timeStyle: 'short' });
}

/** Importe en dólares tal como lo envía el backend ("4.50") */
export const formatUsd = (amount: string | number): string => `${Number(amount).toFixed(2)} USD`;
