import type { Router } from 'vue-router';
import { CLARITY_PROJECT_ID } from '@/config';

/**
 * Microsoft Clarity (analítica). Reglas:
 * - Nunca se carga en /admin ni en /admin/*.
 * - Si ya está cargado y se navega a /admin, se recarga la página para que no grabe el panel.
 * - Los campos de texto, los códigos, los prompts y las imágenes del usuario llevan data-clarity-mask.
 * - Solo en producción.
 */
type ClarityQueue = ((...args: unknown[]) => void) & { q?: unknown[][] };

export const isAdminPath = (path: string) => /^\/admin(?:\/|$)/.test(path);

let loaded = false;

export const isClarityLoaded = () => loaded;

/** Solo para tests */
export function resetClarity() {
  loaded = false;
}

/** Inserta el script de Clarity si no está ya cargado y la ruta no es de admin */
export function loadClarity(path: string, projectId = CLARITY_PROJECT_ID): boolean {
  if (loaded || !projectId || isAdminPath(path)) return false;
  loaded = true;

  const w = window as unknown as { clarity?: ClarityQueue };
  if (!w.clarity) {
    const queue: ClarityQueue = (...args) => (queue.q ??= []).push(args);
    w.clarity = queue;
  }
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;
  script.dataset.clarity = 'true';
  document.head.appendChild(script);
  return true;
}

export interface ClarityOptions {
  enabled?: boolean;
  projectId?: string;
  /** Recarga completa hacia una URL (inyectable para tests) */
  reload?: (url: string) => void;
}

/** Engancha Clarity al router: lo carga fuera de /admin y lo saca de la página al entrar en /admin */
export function installClarity(router: Router, options: ClarityOptions = {}) {
  const { enabled = import.meta.env.PROD, projectId = CLARITY_PROJECT_ID, reload = (url) => window.location.assign(url) } = options;
  if (!enabled || !projectId) return;

  router.beforeEach((to) => {
    if (loaded && isAdminPath(to.path)) {
      reload(router.resolve(to).href);
      return false;
    }
    return true;
  });
  router.afterEach((to, _from, failure) => {
    if (!failure) loadClarity(to.path, projectId);
  });
}
