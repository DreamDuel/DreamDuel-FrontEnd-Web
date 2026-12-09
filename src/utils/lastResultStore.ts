/**
 * Última imagen generada, guardada solo en este navegador (IndexedDB).
 * Los servidores no guardan las imágenes: si se pierde aquí, no se puede recuperar.
 * Si IndexedDB no está disponible (modo privado, navegador antiguo) todo devuelve null sin romper.
 */
export interface StoredResult {
  imageUrl: string;
  prompt: string;
  generationId: string;
  createdAt: string;
}

export const LAST_RESULT_DB = 'dreamduel_last_result_v1';
const STORE = 'results';
const KEY = 'last';

function openDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      if (typeof indexedDB === 'undefined') return resolve(null);
      const request = indexedDB.open(LAST_RESULT_DB, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function withStore<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T | null> {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    const done = (value: T | null) => {
      db.close();
      resolve(value);
    };
    try {
      const tx = db.transaction(STORE, mode);
      const request = action(tx.objectStore(STORE));
      tx.oncomplete = () => done(request.result ?? null);
      tx.onerror = () => done(null);
      tx.onabort = () => done(null);
    } catch {
      done(null);
    }
  });
}

const isStoredResult = (value: unknown): value is StoredResult => {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return ['imageUrl', 'prompt', 'generationId', 'createdAt'].every((key) => typeof record[key] === 'string');
};

export async function saveLastResult(result: StoredResult): Promise<void> {
  const { imageUrl, prompt, generationId, createdAt } = result;
  await withStore('readwrite', (store) => store.put({ imageUrl, prompt, generationId, createdAt }, KEY));
}

export async function loadLastResult(): Promise<StoredResult | null> {
  const value = await withStore('readonly', (store) => store.get(KEY) as IDBRequest<unknown>);
  return isStoredResult(value) ? value : null;
}

export async function clearLastResult(): Promise<void> {
  await withStore('readwrite', (store) => store.delete(KEY));
}
