import { API_URL } from '@/config';

/** Timeout por defecto de las peticiones */
export const DEFAULT_TIMEOUT_MS = 15_000;

/** La generación puede tardar 1-3 min por el arranque en frío de Modal (el backend corta a los 180 s) */
export const GENERATE_TIMEOUT_MS = 200_000;

/** Códigos que genera el propio cliente (no vienen del backend) */
export const CLIENT_ERROR_CODES = ['NETWORK_ERROR', 'TIMEOUT', 'ABORTED', 'INVALID_RESPONSE'] as const;

/**
 * Error de la API en el formato del backend: {"error": {"code": "SNAKE_CASE", "message": "..."}}.
 * `message` es el texto del servidor: sirve para depurar, nunca se muestra al usuario.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export const isApiError = (err: unknown, code?: string): err is ApiError =>
  err instanceof ApiError && (code === undefined || err.code === code);

type QueryValue = string | number | boolean | null | undefined;

export interface ApiRequestOptions {
  method?: 'GET' | 'POST';
  /** Body JSON */
  body?: unknown;
  /** Body multipart (no se combina con `body`) */
  formData?: FormData;
  query?: Record<string, QueryValue>;
  /** Token Bearer (panel de administración) */
  token?: string;
  timeoutMs?: number;
  signal?: AbortSignal;
}

/** Timeout según la ruta: 200 s para /generate y 15 s para el resto */
export function timeoutFor(path: string): number {
  return /^\/generate(?:[/?]|$)/.test(path) ? GENERATE_TIMEOUT_MS : DEFAULT_TIMEOUT_MS;
}

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const url = `${API_URL}${path.startsWith('/') ? path : `/${path}`}`;
  if (!query) return url;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== '') params.set(key, String(value));
  }
  const qs = params.toString();
  return qs ? `${url}?${qs}` : url;
}

/** Convierte una respuesta de error en ApiError, también si el cuerpo no es JSON */
async function toApiError(response: Response): Promise<ApiError> {
  let code = `HTTP_${response.status}`;
  let message = response.statusText || 'Request failed';
  try {
    const data = await response.json();
    const err = data?.error;
    if (err && typeof err.code === 'string') {
      code = err.code;
      if (typeof err.message === 'string') message = err.message;
    }
  } catch {
    // Cuerpo vacío o no JSON (p. ej. un 502 del proxy): se queda el código HTTP_<status>
  }
  return new ApiError(response.status, code, message);
}

/** Único punto de salida HTTP de la app */
export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, options.timeoutMs ?? timeoutFor(path));
  const forwardAbort = () => controller.abort();
  options.signal?.addEventListener('abort', forwardAbort, { once: true });

  const headers: Record<string, string> = { Accept: 'application/json' };
  let body: BodyInit | undefined;
  if (options.formData) {
    body = options.formData;
  } else if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(options.body);
  }
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  const abortError = () =>
    timedOut ? new ApiError(0, 'TIMEOUT', 'Request timed out') : new ApiError(0, 'ABORTED', 'Request aborted');

  try {
    let response: Response;
    try {
      response = await fetch(buildUrl(path, options.query), {
        method: options.method ?? (body === undefined ? 'GET' : 'POST'),
        headers,
        body,
        signal: controller.signal
      });
    } catch {
      if (controller.signal.aborted) throw abortError();
      throw new ApiError(0, 'NETWORK_ERROR', 'Network request failed');
    }

    if (!response.ok) throw await toApiError(response);
    if (response.status === 204) return undefined as T;

    try {
      return (await response.json()) as T;
    } catch {
      if (controller.signal.aborted) throw abortError();
      throw new ApiError(response.status, 'INVALID_RESPONSE', 'Invalid JSON response');
    }
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener('abort', forwardAbort);
  }
}
