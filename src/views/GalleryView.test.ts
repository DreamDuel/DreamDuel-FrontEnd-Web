import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { enableAutoUnmount, flushPromises } from '@vue/test-utils';
import GalleryView from './GalleryView.vue';
import HomeInspiration from '@/components/gallery/HomeInspiration.vue';
import { GALLERY_ITEMS, GALLERY_NEGATIVE, HOME_HIGHLIGHT_IDS, createLikeThisLocation, type GalleryItem } from '@/data/gallery';
import { PROMPT_MAX_LENGTH } from '@/config';
import es from '@/locales/es';
import en from '@/locales/en';
import { makeRouter, mountWithApp } from '@/test/helpers';

enableAutoUnmount(afterEach);

beforeEach(() => {
  document.body.innerHTML = '';
});

const cards = () => document.body.querySelectorAll('[data-testid^="gallery-card-"]');

const lookup = (messages: object, key: string) =>
  key.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown> | undefined)?.[part], messages);

describe('datos de la galería', () => {
  it('tiene los 12 ejemplos, 3 por categoría, con el negative común', () => {
    expect(GALLERY_ITEMS).toHaveLength(12);
    for (const category of ['portraits', 'landscapes', 'creatures', 'scenes']) {
      expect(GALLERY_ITEMS.filter((item) => item.category === category)).toHaveLength(3);
    }
    for (const item of GALLERY_ITEMS) {
      expect(item.image).toBe(`/gallery/${item.id}.webp`);
      expect(item.negativePrompt).toBe(GALLERY_NEGATIVE);
    }
  });

  it('cada ejemplo tiene título y alt en los dos idiomas', () => {
    for (const item of GALLERY_ITEMS) {
      for (const messages of [es, en]) {
        expect(typeof lookup(messages, item.titleKey), item.titleKey).toBe('string');
        expect(typeof lookup(messages, item.altKey), item.altKey).toBe('string');
      }
    }
  });

  it('"Crear algo así" codifica el prompt en la URL y lo corta a 1000 caracteres', () => {
    const router = makeRouter();
    const item = GALLERY_ITEMS.find((i) => i.id === 'baby-dragon')!;
    const resolved = router.resolve(createLikeThisLocation(item));

    expect(resolved.path).toBe('/images');
    expect(resolved.fullPath).not.toContain(' ');
    expect(resolved.query).toEqual({ prompt: item.prompt, negative: GALLERY_NEGATIVE });

    const long: GalleryItem = { ...item, prompt: 'a'.repeat(1500), negativePrompt: undefined };
    const longQuery = router.resolve(createLikeThisLocation(long)).query;
    expect(longQuery.prompt).toHaveLength(PROMPT_MAX_LENGTH);
    expect(longQuery.negative).toBeUndefined();
  });
});

describe('GalleryView', () => {
  it('muestra todas las imágenes con lazy loading, tamaño fijo y alt', async () => {
    await mountWithApp(GalleryView, { path: '/gallery' });

    expect(cards()).toHaveLength(12);
    const img = document.body.querySelector('[data-testid="gallery-card-elven-archer"] img')!;
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('decoding')).toBe('async');
    expect(img.getAttribute('width')).toBe('800');
    expect(img.getAttribute('height')).toBe('1000');
    expect(img.getAttribute('alt')).toContain('Arquera élfica');
    expect(document.body.textContent).not.toContain('Próximamente');
  });

  it('filtra por categoría y guarda el filtro en ?cat=', async () => {
    const { wrapper, router } = await mountWithApp(GalleryView, { path: '/gallery' });

    await wrapper.find('[data-cat="creatures"]').trigger('click');
    await flushPromises();

    expect(router.currentRoute.value.query.cat).toBe('creatures');
    expect(cards()).toHaveLength(3);
    expect(wrapper.find('[data-cat="creatures"]').attributes('aria-pressed')).toBe('true');

    await wrapper.find('[data-testid="gallery-filters"] button').trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.query.cat).toBeUndefined();
    expect(cards()).toHaveLength(12);
  });

  it('lee el filtro de la URL e ignora categorías desconocidas', async () => {
    await mountWithApp(GalleryView, { path: '/gallery?cat=scenes' });
    expect(cards()).toHaveLength(3);
    expect(document.body.querySelector('[data-testid="gallery-card-knights-duel"]')).not.toBeNull();

    document.body.innerHTML = '';
    await mountWithApp(GalleryView, { path: '/gallery?cat=nope' });
    expect(cards()).toHaveLength(12);
  });

  it('muestra el placeholder animado si la imagen no existe', async () => {
    const { wrapper } = await mountWithApp(GalleryView, { path: '/gallery' });
    const card = wrapper.find('[data-testid="gallery-card-phoenix"]');

    await card.find('img').trigger('error');

    const placeholder = card.find('[data-testid="gallery-placeholder"]');
    expect(placeholder.exists()).toBe(true);
    expect(placeholder.classes()).toContain('animate-pulse');
    expect(placeholder.attributes('aria-label')).toContain('Fénix');
    expect(card.find('img').exists()).toBe(false);
  });

  it('abre el lightbox con el prompt y "Crear algo así" lleva al generador', async () => {
    const { wrapper, router } = await mountWithApp(GalleryView, { path: '/gallery' });
    const item = GALLERY_ITEMS.find((i) => i.id === 'sky-islands')!;

    await wrapper.find('[data-testid="gallery-card-sky-islands"]').trigger('click');
    await flushPromises();

    const lightbox = document.body.querySelector('[data-testid="gallery-lightbox"]')!;
    expect(lightbox.querySelector('[data-testid="gallery-prompt"]')!.textContent).toBe(item.prompt);
    expect(lightbox.textContent).toContain('Copiar prompt');

    const link = lightbox.querySelector<HTMLAnchorElement>('[data-testid="create-like-this"]')!;
    expect(router.resolve(link.getAttribute('href')!).query).toEqual({ prompt: item.prompt, negative: GALLERY_NEGATIVE });

    link.click();
    await flushPromises();
    expect(router.currentRoute.value.name).toBe('images');
    expect(document.body.querySelector('[data-testid="gallery-lightbox"]')).toBeNull();
  });
});

describe('HomeInspiration', () => {
  it('muestra 4 ejemplos de la galería', async () => {
    await mountWithApp(HomeInspiration);
    expect(Array.from(cards()).map((el) => el.getAttribute('data-testid'))).toEqual(HOME_HIGHLIGHT_IDS.map((id) => `gallery-card-${id}`));
  });
});
