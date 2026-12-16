import robots from '../../public/robots.txt?raw';
import sitemap from '../../public/sitemap.xml?raw';
import { afterEach, describe, expect, it } from 'vitest';
import { defineComponent, h, nextTick } from 'vue';
import { enableAutoUnmount, flushPromises } from '@vue/test-utils';
import { useRouteHead } from './useRouteHead';
import i18n from '@/i18n';
import { mountWithApp } from '@/test/helpers';

enableAutoUnmount(afterEach);

const Head = defineComponent({
  setup() {
    useRouteHead();
    return () => h('div');
  }
});

const Stub = { render: () => h('div') };
const routes = [
  { path: '/', name: 'home', component: Stub, meta: { seo: 'home' } },
  { path: '/gallery', name: 'gallery', component: Stub, meta: { seo: 'gallery' } },
  { path: '/admin', name: 'admin', component: Stub, meta: { seo: 'admin', robots: 'noindex, nofollow' } }
];

const meta = (attr: 'name' | 'property', key: string) => document.head.querySelector(`meta[${attr}="${key}"]`)?.getAttribute('content');

describe('useRouteHead', () => {
  it('pone title, description, Open Graph, canonical y robots según la ruta y el idioma', async () => {
    const { router } = await mountWithApp(Head, { path: '/', routes });

    expect(document.title).toBe('DreamDuel · Generador de imágenes con IA');
    expect(meta('name', 'description')).toContain('Describe lo que imaginas');
    expect(meta('property', 'og:url')).toBe('https://www.dreamduel.lat/');
    expect(meta('name', 'robots')).toBeUndefined();

    await router.push('/gallery?cat=creatures');
    await flushPromises();
    expect(document.title).toBe('Galería de inspiración · DreamDuel');
    expect(meta('property', 'og:title')).toBe('Galería de inspiración · DreamDuel');
    expect(meta('name', 'twitter:description')).toContain('Ejemplos de imágenes');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://www.dreamduel.lat/gallery');

    i18n.global.locale.value = 'en';
    await nextTick();
    expect(document.title).toBe('Inspiration gallery · DreamDuel');
    expect(meta('property', 'og:locale')).toBe('en_US');
    i18n.global.locale.value = 'es';

    await router.push('/admin');
    await flushPromises();
    expect(meta('name', 'robots')).toBe('noindex, nofollow');

    await router.push('/');
    await flushPromises();
    expect(meta('name', 'robots')).toBeUndefined();
  });
});

describe('robots.txt y sitemap.xml', () => {
  it('robots.txt bloquea /admin y apunta al sitemap', () => {
    expect(robots).toMatch(/^Disallow: \/admin$/m);
    expect(robots).toContain('Sitemap: https://www.dreamduel.lat/sitemap.xml');
  });

  it('el sitemap tiene las rutas públicas y no /admin', () => {
    for (const path of ['/', '/images', '/subscribe', '/gallery', '/terms', '/privacy']) {
      expect(sitemap).toContain(`<loc>https://www.dreamduel.lat${path}</loc>`);
    }
    expect(sitemap).not.toContain('/admin<');
  });
});
