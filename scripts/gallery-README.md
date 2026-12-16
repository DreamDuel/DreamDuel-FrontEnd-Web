# Imágenes de la galería

La galería (`/gallery`) y la franja "Inspírate" de la portada leen los ejemplos de [`src/data/gallery.ts`](../src/data/gallery.ts). Cada ejemplo busca su imagen en `public/gallery/<id>.webp`. Mientras una imagen falte, su tarjeta muestra un placeholder animado, así que se pueden subir poco a poco.

## Regla de contenido

Solo imágenes aptas para todo público:

- Personajes adultos y vestidos.
- Sin poses sugerentes.
- Sin violencia gráfica (en `knights-duel` el duelo no debe mostrar heridas ni sangre).

Si una imagen no cumple, se descarta y se vuelve a generar. No se publica "casi bien".

## Cómo producir cada imagen

1. **Generarla con la propia app.** Abre `/gallery`, elige el ejemplo y pulsa "Crear algo así": el generador se abre con el prompt y el negative ya escritos. Genera varias veces hasta tener una buena. El negative común es:

   ```
   nsfw, nudity, lowres, blurry, deformed hands, extra fingers, text, watermark
   ```

2. **Revisarla a mano** a tamaño completo: manos, caras, texto o marcas de agua colados, y la regla de contenido de arriba.

3. **Convertirla a WebP** de 800 px de ancho, recortada a 4:5 (800 × 1000), y que pese **menos de 150 KB**. Por ejemplo, con [ImageMagick](https://imagemagick.org):

   ```bash
   magick entrada.png -resize 800x1000^ -gravity center -extent 800x1000 -quality 80 public/gallery/<id>.webp
   ```

   o con `cwebp` (de libwebp), recortando antes a 4:5:

   ```bash
   cwebp -q 80 -resize 800 1000 entrada.png -o public/gallery/<id>.webp
   ```

   Si pasa de 150 KB, baja la calidad (`-quality 70`, `-q 70`) y vuelve a comprobar.

4. **Guardarla como `public/gallery/<id>.webp`**, con el `id` exacto de la tabla.

5. Comprueba en `npm run dev` que la tarjeta ya no muestra el placeholder y que el lightbox se ve bien.

## Ejemplos

| id | Categoría |
|---|---|
| `elven-archer` | portraits |
| `sorceress` | portraits |
| `steampunk-inventor` | portraits |
| `sky-islands` | landscapes |
| `desert-temple` | landscapes |
| `underwater-kingdom` | landscapes |
| `baby-dragon` | creatures |
| `white-wolf` | creatures |
| `phoenix` | creatures |
| `knights-duel` | scenes |
| `cyber-samurai` | scenes |
| `fantasy-tavern` | scenes |

Los prompts exactos están en `src/data/gallery.ts`.

## Añadir un ejemplo nuevo

1. Añade la entrada en `ENTRIES` de `src/data/gallery.ts` (id, clave i18n, categoría y prompt).
2. Añade `gallery.items.<clave>.title` y `.alt` en `src/locales/es.ts` y `src/locales/en.ts`. El `alt` describe la imagen, no repite el título.
3. Produce la imagen con los pasos de arriba.
