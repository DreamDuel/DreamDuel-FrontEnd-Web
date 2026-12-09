import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { API_URL } from '@/config';
import { ApiError, DEFAULT_TIMEOUT_MS, GENERATE_TIMEOUT_MS, apiRequest, isApiError, timeoutFor } from './api';

const fetchMock = vi.fn();

const jsonResponse = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

/** fetch que solo termina cuando se aborta su señal */
const hangingFetch = (_url: string, init: RequestInit) =>
  new Promise<Response>((_resolve, reject) => {
    init.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
  });

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.useRealTimers();
  fetchMock.mockReset();
});

describe('apiRequest', () => {
  it('hace GET a la URL base y devuelve el JSON', async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, { ok: true }));

    await expect(apiRequest('/plans')).resolves.toEqual({ ok: true });

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe(`${API_URL}/plans`);
    expect(init.method).toBe('GET');
  });

  it('envía JSON por POST, el token Bearer y la query sin valores vacíos', async () => {
    fetchMock.mockResolvedValue(jsonResponse(201, { id: 1 }));

    await apiRequest('/admin/subscriptions', {
      method: 'POST',
      body: { a: 1 },
      token: 'secret',
      query: { q: 'DD', status: undefined, limit: 50, empty: '' }
    });

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe(`${API_URL}/admin/subscriptions?q=DD&limit=50`);
    expect(init.headers['Content-Type']).toBe('application/json');
    expect(init.headers.Authorization).toBe('Bearer secret');
    expect(JSON.parse(init.body)).toEqual({ a: 1 });
  });

  it('envía multipart sin forzar el Content-Type', async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, { uploadId: 'x' }));
    const formData = new FormData();

    await apiRequest('/upload/image', { method: 'POST', formData });

    const init = fetchMock.mock.calls[0]![1];
    expect(init.body).toBe(formData);
    expect(init.headers['Content-Type']).toBeUndefined();
  });

  it('parsea el formato de error del backend en un ApiError', async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(429, { error: { code: 'DAILY_LIMIT_REACHED', message: 'Llegaste al límite' } })
    );

    const error = await apiRequest('/generate', { method: 'POST', body: {} }).catch((e) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 429, code: 'DAILY_LIMIT_REACHED', message: 'Llegaste al límite' });
    expect(isApiError(error, 'DAILY_LIMIT_REACHED')).toBe(true);
  });

  it('usa HTTP_<status> si el error no viene en el formato del backend', async () => {
    fetchMock.mockResolvedValue(new Response('<html>Bad Gateway</html>', { status: 502, statusText: 'Bad Gateway' }));

    await expect(apiRequest('/plans')).rejects.toMatchObject({ status: 502, code: 'HTTP_502' });
  });

  it('lanza NETWORK_ERROR si la red está caída', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(apiRequest('/plans')).rejects.toMatchObject({ status: 0, code: 'NETWORK_ERROR' });
  });

  it('lanza TIMEOUT a los 15 s en las rutas normales', async () => {
    vi.useFakeTimers();
    fetchMock.mockImplementation(hangingFetch);

    const promise = apiRequest('/plans').catch((e) => e);
    await vi.advanceTimersByTimeAsync(DEFAULT_TIMEOUT_MS - 1);
    expect(fetchMock.mock.calls[0]![1].signal.aborted).toBe(false);
    await vi.advanceTimersByTimeAsync(1);

    await expect(promise).resolves.toMatchObject({ code: 'TIMEOUT' });
  });

  it('espera hasta 200 s en /generate', async () => {
    vi.useFakeTimers();
    fetchMock.mockImplementation(hangingFetch);

    const promise = apiRequest('/generate', { method: 'POST', body: {} }).catch((e) => e);
    await vi.advanceTimersByTimeAsync(DEFAULT_TIMEOUT_MS * 2);
    expect(fetchMock.mock.calls[0]![1].signal.aborted).toBe(false);
    await vi.advanceTimersByTimeAsync(GENERATE_TIMEOUT_MS);

    await expect(promise).resolves.toMatchObject({ code: 'TIMEOUT' });
  });

  it('lanza ABORTED si se cancela desde fuera', async () => {
    fetchMock.mockImplementation(hangingFetch);
    const controller = new AbortController();

    const promise = apiRequest('/plans', { signal: controller.signal });
    controller.abort();

    await expect(promise).rejects.toMatchObject({ code: 'ABORTED' });
  });

  it('lanza INVALID_RESPONSE si el cuerpo OK no es JSON', async () => {
    fetchMock.mockResolvedValue(new Response('not json', { status: 200 }));

    await expect(apiRequest('/plans')).rejects.toMatchObject({ code: 'INVALID_RESPONSE' });
  });
});

describe('timeoutFor', () => {
  it('da 200 s solo a /generate', () => {
    expect(timeoutFor('/generate')).toBe(GENERATE_TIMEOUT_MS);
    expect(timeoutFor('/generate?x=1')).toBe(GENERATE_TIMEOUT_MS);
    expect(timeoutFor('/generated')).toBe(DEFAULT_TIMEOUT_MS);
    expect(timeoutFor('/subscriptions/DD-AAAA-BBBB')).toBe(DEFAULT_TIMEOUT_MS);
  });
});
