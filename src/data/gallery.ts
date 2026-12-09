import type { RouteLocationRaw } from 'vue-router';
import { PROMPT_MAX_LENGTH } from '@/config';

export const GALLERY_CATEGORIES = ['portraits', 'landscapes', 'creatures', 'scenes'] as const;
export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  /** Ruta pública de la imagen: public/gallery/<id>.webp */
  image: string;
  category: GalleryCategory;
  prompt: string;
  negativePrompt?: string;
  /** Clave i18n del título */
  titleKey: string;
  /** Clave i18n del texto alternativo */
  altKey: string;
}

/** Tamaño de las imágenes de la galería (800 px de ancho, formato 4:5) */
export const GALLERY_IMAGE_WIDTH = 800;
export const GALLERY_IMAGE_HEIGHT = 1000;

/** Negative prompt común de los ejemplos */
export const GALLERY_NEGATIVE = 'nsfw, nudity, lowres, blurry, deformed hands, extra fingers, text, watermark';

/**
 * Regla de contenido: solo imágenes aptas para todo público.
 * Personajes adultos y vestidos, sin poses sugerentes ni violencia gráfica.
 */
const ENTRIES: [id: string, key: string, category: GalleryCategory, prompt: string][] = [
  ['elven-archer', 'elvenArcher', 'portraits', 'elven archer in a misty forest at dawn, emerald hooded cloak, soft rim light, cinematic fantasy portrait, highly detailed'],
  ['sorceress', 'sorceress', 'portraits', 'sorceress casting a glowing violet spell, flowing long robes, dramatic lighting, full body, epic fantasy art'],
  ['steampunk-inventor', 'steampunkInventor', 'portraits', 'steampunk inventor in her workshop, brass goggles, leather apron, warm lamplight, intricate gadgets'],
  ['sky-islands', 'skyIslands', 'landscapes', 'floating sky islands with waterfalls and a small castle, golden hour, epic fantasy landscape, volumetric clouds'],
  ['desert-temple', 'desertTemple', 'landscapes', 'ancient desert temple under a starry night sky, moonlight, atmospheric, matte painting'],
  ['underwater-kingdom', 'underwaterKingdom', 'landscapes', 'underwater kingdom with bioluminescent coral and a crystal palace, rays of light, dreamy'],
  ['baby-dragon', 'babyDragon', 'creatures', "friendly baby dragon curled on a pile of old books in a wizard's library, warm candlelight, cute"],
  ['white-wolf', 'whiteWolf', 'creatures', 'majestic white wolf in a snowy pine forest under the aurora borealis, photorealistic'],
  ['phoenix', 'phoenix', 'creatures', 'giant phoenix rising over a mountain lake at sunrise, fiery feathers, epic scale'],
  ['knights-duel', 'knightsDuel', 'scenes', 'two armored knights dueling on a cliff at sunset, dynamic pose, wind and embers, cinematic'],
  ['cyber-samurai', 'cyberSamurai', 'scenes', 'cyberpunk samurai in full armor standing in neon rain, reflective street, purple and pink lights'],
  ['fantasy-tavern', 'fantasyTavern', 'scenes', 'cozy fantasy tavern interior, adventurers around a fireplace, painterly style, warm tones']
];

export const GALLERY_ITEMS: readonly GalleryItem[] = ENTRIES.map(([id, key, category, prompt]) => ({
  id,
  image: `/gallery/${id}.webp`,
  category,
  prompt,
  negativePrompt: GALLERY_NEGATIVE,
  titleKey: `gallery.items.${key}.title`,
  altKey: `gallery.items.${key}.alt`
}));

/** Los 4 ejemplos de la franja "Inspírate" de la portada (uno por categoría) */
export const HOME_HIGHLIGHT_IDS = ['sky-islands', 'baby-dragon', 'elven-archer', 'cyber-samurai'] as const;

export const isGalleryCategory = (value: unknown): value is GalleryCategory =>
  typeof value === 'string' && (GALLERY_CATEGORIES as readonly string[]).includes(value);

/** Enlace "Crear algo así": abre el generador con el prompt y el negative ya escritos */
export function createLikeThisLocation(item: GalleryItem): RouteLocationRaw {
  const query: Record<string, string> = { prompt: item.prompt.slice(0, PROMPT_MAX_LENGTH) };
  if (item.negativePrompt) query.negative = item.negativePrompt.slice(0, PROMPT_MAX_LENGTH);
  return { name: 'images', query };
}
