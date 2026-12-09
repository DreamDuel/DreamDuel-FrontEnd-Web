/** Crea o actualiza una etiqueta <meta>; con content null la quita */
export function setMeta(attr: 'name' | 'property', key: string, content: string | null): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (content === null) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/** Crea o actualiza <link rel="canonical"> */
export function setCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

export interface HeadData {
  title: string;
  description: string;
  /** URL absoluta de la página (canonical y og:url) */
  url: string;
  /** p. ej. es_PE o en_US */
  ogLocale: string;
  /** Contenido de <meta name="robots">; sin valor se quita (indexable) */
  robots?: string;
}

/** Título, descripción, Open Graph, Twitter card, canonical y robots de la página actual */
export function applyHead({ title, description, url, ogLocale, robots }: HeadData): void {
  document.title = title;
  setMeta('name', 'description', description);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', description);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:locale', ogLocale);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', description);
  setMeta('name', 'robots', robots ?? null);
  setCanonical(url);
}
