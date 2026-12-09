import { computed, ref } from 'vue';
import { ApiError, isApiError } from '@/services/api';
import { getStats } from '@/services/admin';
import { readStorage, writeStorage } from '@/utils/storage';

/** El token vive solo en sessionStorage: se borra al cerrar la pestaña */
export const ADMIN_TOKEN_KEY = 'dreamduel_admin_token_v1';

const token = ref<string | null>(null);
let initialized = false;

function init() {
  if (initialized) return;
  initialized = true;
  token.value = readStorage(sessionStorage, ADMIN_TOKEN_KEY);
}

function setToken(value: string | null) {
  token.value = value;
  writeStorage(sessionStorage, ADMIN_TOKEN_KEY, value);
}

/** Solo para tests */
export function resetAdminSession() {
  initialized = false;
  token.value = null;
}

/** Sesión del panel de administración. Un 401 en cualquier llamada devuelve al login */
export function useAdminSession() {
  init();

  /** Comprueba el token contra la API antes de guardarlo */
  async function login(raw: string): Promise<void> {
    const candidate = raw.trim();
    if (!candidate) throw new ApiError(401, 'UNAUTHORIZED', 'Empty token');
    await getStats(candidate);
    setToken(candidate);
  }

  function logout() {
    setToken(null);
  }

  /** Ejecuta una llamada con el token; si la API responde 401, cierra la sesión */
  async function run<T>(call: (token: string) => Promise<T>): Promise<T> {
    if (!token.value) throw new ApiError(401, 'UNAUTHORIZED', 'Not logged in');
    try {
      return await call(token.value);
    } catch (err) {
      if (isApiError(err, 'UNAUTHORIZED')) logout();
      throw err;
    }
  }

  return { isLoggedIn: computed(() => !!token.value), login, logout, run };
}
