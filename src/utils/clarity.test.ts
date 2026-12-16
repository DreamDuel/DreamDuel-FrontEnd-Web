import { beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest';
import { installClarity, isAdminPath, isClarityLoaded, loadClarity, resetClarity } from './clarity';
import { makeRouter } from '@/test/helpers';

// No se inserta de verdad: happy-dom no descarga scripts externos y solo ensuciaría la salida
let append: MockInstance<(node: Node) => Node>;
const clarityScripts = () =>
  append.mock.calls.map(([node]) => node).filter((node): node is HTMLScriptElement => node instanceof HTMLScriptElement && node.dataset.clarity === 'true');

beforeEach(() => {
  resetClarity();
  append = vi.spyOn(document.head, 'appendChild').mockImplementation((node) => node);
  delete (window as { clarity?: unknown }).clarity;
});

describe('Clarity', () => {
  it('reconoce /admin y /admin/* como rutas de admin', () => {
    expect(isAdminPath('/admin')).toBe(true);
    expect(isAdminPath('/admin/')).toBe(true);
    expect(isAdminPath('/admin/pagos')).toBe(true);
    expect(isAdminPath('/administrar')).toBe(false);
    expect(isAdminPath('/images')).toBe(false);
  });

  it('carga el script una sola vez y nunca en /admin', () => {
    expect(loadClarity('/admin/stats', 'abc')).toBe(false);
    expect(clarityScripts()).toHaveLength(0);

    expect(loadClarity('/', 'abc')).toBe(true);
    expect(loadClarity('/gallery', 'abc')).toBe(false);
    expect(clarityScripts()).toHaveLength(1);
    expect(clarityScripts()[0]!.getAttribute('src')).toBe('https://www.clarity.ms/tag/abc');
    expect(typeof (window as { clarity?: unknown }).clarity).toBe('function');
  });

  it('entrando directo en /admin no lo carga', async () => {
    const router = makeRouter();
    installClarity(router, { enabled: true, projectId: 'abc', reload: vi.fn() });

    await router.push('/admin');
    expect(isClarityLoaded()).toBe(false);
    expect(clarityScripts()).toHaveLength(0);
  });

  it('si ya está cargado, ir a /admin recarga la página en vez de navegar', async () => {
    const reload = vi.fn();
    const router = makeRouter();
    installClarity(router, { enabled: true, projectId: 'abc', reload });

    await router.push('/gallery');
    expect(isClarityLoaded()).toBe(true);

    await router.push('/admin');
    expect(reload).toHaveBeenCalledWith('/admin');
    expect(router.currentRoute.value.path).toBe('/gallery');
  });

  it('desactivado (desarrollo y tests) no hace nada', async () => {
    const router = makeRouter();
    installClarity(router, { enabled: false, projectId: 'abc' });
    await router.push('/');
    expect(clarityScripts()).toHaveLength(0);
  });
});

describe('enmascarado para Clarity', () => {
  const sources = import.meta.glob('/src/**/*.vue', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

  it('todos los inputs y textareas llevan data-clarity-mask', () => {
    const missing: string[] = [];
    for (const [file, source] of Object.entries(sources)) {
      for (const match of source.matchAll(/<(input|textarea)\b[^>]*>/g)) {
        if (!/data-clarity-mask="true"/i.test(match[0])) missing.push(`${file}: ${match[0].slice(0, 60)}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('el código, el prompt y las imágenes del usuario también se enmascaran', () => {
    const masked = (file: string, marker: string) => {
      const source = sources[file]!;
      const tag = source.slice(source.lastIndexOf('<', source.indexOf(marker)), source.indexOf('>', source.indexOf(marker)) + 1);
      return /data-clarity-mask="true"/i.test(tag);
    };
    expect(masked('/src/components/PaymentSteps.vue', 'data-testid="payment-code"')).toBe(true);
    expect(masked('/src/components/SubscriptionSummary.vue', 'data-testid="account-code"')).toBe(true);
    expect(masked('/src/components/GenerationResultModal.vue', ':src="imageUrl"')).toBe(true);
    expect(masked('/src/components/GenerationResultModal.vue', '{{ prompt }}')).toBe(true);
    expect(masked('/src/components/ReferenceImageUpload.vue', ':src="previewUrl"')).toBe(true);
  });
});
