# DreamDuel — Frontend Web

Generador de imágenes con IA apto para todo público. El usuario describe la imagen (y opcionalmente sube una imagen de referencia), genera con su código de suscripción y descarga el resultado.

**Stack:** Vue 3 · TypeScript · Vite · Tailwind CSS · vue-router · vue-i18n (español / inglés) · Vitest

Las convenciones del código están en [CLAUDE.md](CLAUDE.md).

## Inicio rápido

Requiere Node.js 20.19+ o 22.12+.

```bash
npm install
cp .env.example .env   # en desarrollo, sin VITE_API_URL se usa http://localhost:8000/api
npm run dev            # http://localhost:5173
```

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Chequeo de tipos + build de producción en `dist/` (exige `VITE_API_URL`) |
| `npm run type-check` | Solo chequeo de tipos (`vue-tsc`) |
| `npm run lint` | ESLint |
| `npm test` | Tests (Vitest); `npm run test:watch` para modo interactivo |
| `npm run preview` | Sirve el build de producción localmente |

## Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL del backend **incluyendo** `/api` (ej. `https://dreamduel-backend-web.onrender.com/api`). Obligatoria en el build de producción: si falta, `npm run build` falla. En desarrollo, por defecto `http://localhost:8000/api`. |

## Estructura

```
src/
├── views/            # Páginas: solo componen componentes y composables
├── components/       # UI reutilizable (BaseModal, PromptFields, ReferenceImageUpload...)
├── composables/      # Lógica y estado (useImageGeneration...)
├── services/         # api.ts (cliente HTTP único), errors.ts (mapa de errores) y servicios por dominio
├── layouts/          # MainLayout (navbar + navegación inferior en móvil)
├── utils/            # Almacenamiento seguro e ID de sesión anónima
├── locales/          # Traducciones es / en (mismas claves)
├── router/           # Rutas
├── config.ts         # Configuración y constantes
└── i18n.ts           # Configuración de idioma y setLocale()
```

## Rutas

| Ruta | Vista |
|---|---|
| `/` | Landing |
| `/images` | Generador de imágenes (acepta `?prompt=` y `?negative=` para precargar el texto) |
| `/gallery` | Galería |
| `/settings` | Idioma y enlaces legales |
| `/terms`, `/privacy` | Términos y política de privacidad |

## API utilizada

Todas las llamadas pasan por `src/services/api.ts`: timeout de 200 s para `/generate` y 15 s para el resto, y errores normalizados en `ApiError {status, code, message}` a partir del formato `{"error": {"code", "message"}}` del backend. Los mensajes que ve el usuario salen de `errors.<CODE>` en i18n.

| Método | Endpoint | Uso |
|---|---|---|
| `POST` | `/upload/image` | Sube la imagen de referencia (`multipart/form-data`) y devuelve un `uploadId` de un solo uso |
| `POST` | `/generate` | Genera la imagen con el código de suscripción; devuelve la imagen como data URL y el cupo del día |

## Despliegue

Vercel, con `vercel.json` redirigiendo todas las rutas a `index.html`. Define `VITE_API_URL` en las variables de entorno del proyecto. El CI de GitHub Actions ejecuta lint, type-check, tests y build en cada push y pull request.
