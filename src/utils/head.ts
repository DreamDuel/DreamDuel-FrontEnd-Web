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

/** Robots por ruta: las privadas (como /admin) llevan noindex */
export function setRobots(robots: string | undefined): void {
  setMeta('name', 'robots', robots ?? null);
}
