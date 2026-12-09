# DreamDuel Frontend: convenciones

Vue 3 + TypeScript + Vite + Tailwind + vue-router + vue-i18n. Generador de imágenes con IA apto para todo público, con suscripción mensual pagada por PayPal y validada a mano por el admin.

El backend (FastAPI) vive en `../DreamDuel-BackEnd-Web`. Su código (`app/api/routes`, `app/schemas`) es la fuente de verdad del contrato de la API.

## Comandos

| Comando | Para qué |
|---|---|
| `npm run dev` | Servidor de desarrollo (http://localhost:5173) |
| `npm run lint` | ESLint |
| `npm run type-check` | `vue-tsc` |
| `npm test` | Vitest (`npm run test:watch` en modo interactivo) |
| `npm run build` | Type-check + build. Exige `VITE_API_URL` y `VITE_SUPPORT_EMAIL` |

Antes de dar algo por terminado: lint, type-check, test y build en verde.

## Reglas

- **Componentes:** siempre Composition API con `<script setup lang="ts">`.
- **HTTP:** toda llamada pasa por `src/services/api.ts` (`apiRequest`). Nada de `fetch` directo en componentes, composables ni otros servicios. Los servicios por dominio (`generation.ts`, `subscriptions.ts`, `admin.ts`) envuelven `apiRequest`.
- **Errores:** la API responde `{"error": {"code", "message"}}` y `apiRequest` lo convierte en `ApiError {status, code, message}`. En la UI se muestra `t(errorMessageKey(err), ERROR_MESSAGE_PARAMS)` (`src/services/errors.ts`), **nunca** el `message` del servidor; los params dan `{email}` de soporte a cualquier mensaje.
- **Emails:** el único correo de contacto es `SUPPORT_EMAIL` (`src/config.ts`, de `VITE_SUPPORT_EMAIL`). Nunca escribas un email a mano: pásalo como parámetro. Un código nuevo del backend se añade a `KNOWN_ERROR_CODES` y a `errors.<CODE>` en los dos idiomas.
- **i18n:** ningún texto visible escrito en los componentes. Todo va en `src/locales/es.ts` y `src/locales/en.ts`, con las mismas claves (hay un test que lo comprueba). No uses `@` ni `|` dentro de los mensajes: son sintaxis de vue-i18n; pasa emails y similares como parámetros.
- **Capas:** las vistas (`src/views`) solo componen. La lógica y el estado van en composables (`src/composables`) y la UI reutilizable en `src/components`. Una vista no debería pasar de ~150 líneas.
- **Modales:** usa siempre `BaseModal` (focus-trap, Escape, aria y bloqueo de scroll).
- **Precios:** salen siempre de `GET /api/plans`. Nunca escribas montos a mano.
- **Almacenamiento:** usa `readStorage`/`writeStorage` (`src/utils/storage.ts`). Las claves nuevas llevan versión (`dreamduel_<cosa>_v1`). El token de admin va solo en `sessionStorage`. La última imagen generada va en IndexedDB a través de `src/utils/lastResultStore.ts`.
- **Galería:** los ejemplos viven en `src/data/gallery.ts` (títulos y `alt` en i18n) y sus imágenes en `public/gallery/<id>.webp`. Solo contenido apto para todo público.
- **Estilo visual:** tema oscuro con los colores de `tailwind.config.js` (`primary`, `accent-crimson`, `accent-teal`), los gradientes existentes y la navegación inferior en móvil. Para texto secundario usa `text-text-secondary` (cumple contraste AA); `text-text-tertiary` solo para placeholders o decoración.
- **Accesibilidad:** cada input con su `<label for>`, foco visible y todo usable con teclado.
- **Tests:** Vitest + @vue/test-utils, junto al archivo que prueban (`*.test.ts`). Los tests de locales viven fuera de `src/locales/` porque el plugin de i18n trata todo lo de esa carpeta como mensajes.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `test:`).
