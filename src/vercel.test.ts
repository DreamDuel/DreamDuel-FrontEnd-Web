import { describe, expect, it } from 'vitest';
import raw from '../vercel.json?raw';

interface HeaderRule {
  source: string;
  headers: { key: string; value: string }[];
}
const config = JSON.parse(raw) as { rewrites: { source: string; destination: string }[]; headers: HeaderRule[] };

const headersFor = (source: string) => Object.fromEntries((config.headers.find((rule) => rule.source === source)?.headers ?? []).map((h) => [h.key, h.value]));

describe('vercel.json', () => {
  it('mantiene la reescritura de la SPA', () => {
    expect(config.rewrites).toContainEqual({ source: '/(.*)', destination: '/index.html' });
  });

  it('envía las cabeceras de seguridad en todas las rutas', () => {
    const all = headersFor('/(.*)');
    expect(all['X-Frame-Options']).toBe('DENY');
    expect(all['Referrer-Policy']).toBeTruthy();
    expect(all['Permissions-Policy']).toContain('camera=()');

    const csp = all['Content-Security-Policy']!;
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toMatch(/connect-src 'self' https:\/\/dreamduel-backend-web\.onrender\.com/);
    // Sin scripts inline ni eval
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-(inline|eval)'/);
  });

  it('marca /admin como noindex', () => {
    expect(headersFor('/admin')['X-Robots-Tag']).toBe('noindex, nofollow');
    expect(headersFor('/admin/(.*)')['X-Robots-Tag']).toBe('noindex, nofollow');
  });
});
