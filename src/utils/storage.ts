/** Claves de localStorage de versiones anteriores de la app que ya no se usan */
const LEGACY_KEYS = ['gumroad_license_key'] as const;

/** Lee localStorage sin romper si el navegador lo bloquea (modo privado, cookies desactivadas) */
export function readStorage(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(storage: Storage, key: string, value: string | null): void {
  try {
    if (value === null) storage.removeItem(key);
    else storage.setItem(key, value);
  } catch {
    // Sin almacenamiento disponible: la app sigue funcionando en memoria
  }
}

/** Borra los datos de versiones anteriores (p. ej. la clave de licencia de Gumroad) */
export function cleanupLegacyStorage(): void {
  for (const key of LEGACY_KEYS) writeStorage(localStorage, key, null);
}
