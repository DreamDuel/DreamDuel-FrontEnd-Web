import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LAST_RESULT_DB, clearLastResult, loadLastResult, saveLastResult } from './lastResultStore';

const RESULT = { imageUrl: 'data:image/png;base64,AA', prompt: 'un faro', generationId: 'g1', createdAt: '2026-12-09T10:00:00Z' };

afterEach(async () => {
  await clearLastResult();
});

describe('lastResultStore', () => {
  it('guarda, recupera y borra la última imagen', async () => {
    expect(await loadLastResult()).toBeNull();

    await saveLastResult(RESULT);
    expect(await loadLastResult()).toEqual(RESULT);

    await saveLastResult({ ...RESULT, generationId: 'g2' });
    expect((await loadLastResult())?.generationId).toBe('g2');

    await clearLastResult();
    expect(await loadLastResult()).toBeNull();
  });

  it('guarda solo los campos conocidos', async () => {
    await saveLastResult({ ...RESULT, extra: 'x' } as typeof RESULT);
    expect(await loadLastResult()).toEqual(RESULT);
  });

  it('ignora registros con otra forma', async () => {
    await new Promise<void>((resolve) => {
      const request = indexedDB.open(LAST_RESULT_DB, 1);
      request.onsuccess = () => {
        const tx = request.result.transaction('results', 'readwrite');
        tx.objectStore('results').put({ imageUrl: 42 }, 'last');
        tx.oncomplete = () => {
          request.result.close();
          resolve();
        };
      };
    });
    expect(await loadLastResult()).toBeNull();
  });

  it('sin IndexedDB devuelve null sin romper', async () => {
    vi.stubGlobal('indexedDB', undefined);
    await expect(saveLastResult(RESULT)).resolves.toBeUndefined();
    expect(await loadLastResult()).toBeNull();
  });
});
