# DreamDuel — Frontend Web

Generador de imágenes con IA apto para todo público. El usuario se suscribe con un pago mensual por PayPal que el admin valida a mano, recibe un código de suscripción y con él genera hasta el límite diario. Describe la imagen (y opcionalmente sube una imagen de referencia) y descarga el resultado: las imágenes no se guardan en el servidor.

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
| `npm run build` | Chequeo de tipos + build de producción en `dist/` (exige `VITE_API_URL` y `VITE_SUPPORT_EMAIL`) |
| `npm run type-check` | Solo chequeo de tipos (`vue-tsc`) |
| `npm run lint` | ESLint |
| `npm test` | Tests (Vitest); `npm run test:watch` para modo interactivo |
| `npm run preview` | Sirve el build de producción localmente |

## Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL del backend **incluyendo** `/api` (ej. `https://dreamduel-backend-web.onrender.com/api`). Obligatoria en el build de producción: si falta, `npm run build` falla. En desarrollo, por defecto `http://localhost:8000/api`. |
| `VITE_SUPPORT_EMAIL` | Único correo de contacto que ve el usuario: soporte, privacidad, páginas legales y mensajes de error. Obligatoria en el build de producción (falla si falta o no es un email válido). En desarrollo, por defecto `soporte@example.com`. No escribas emails a mano en el código: usa `SUPPORT_EMAIL` de `src/config.ts` (hay un test que lo comprueba). |

## Estructura

```
src/
├── views/            # Páginas: solo componen componentes y composables
├── components/       # UI reutilizable (BaseModal, PromptFields...); admin/ y gallery/ por dominio
├── composables/      # Lógica y estado (useImageGeneration, useSubscription, useAdmin*...)
├── services/         # api.ts (cliente HTTP único), errors.ts (mapa de errores) y servicios por dominio
├── layouts/          # MainLayout (navbar + navegación inferior en móvil)
├── data/             # Ejemplos de la galería (gallery.ts)
├── utils/            # Almacenamiento, ID de sesión, formatos, head/SEO, última imagen (IndexedDB)
├── locales/          # Traducciones es / en (mismas claves)
├── router/           # Rutas
├── config.ts         # Configuración y constantes
└── i18n.ts           # Configuración de idioma y setLocale()
```

## Rutas

| Ruta | Vista |
|---|---|
| `/` | Landing con planes y la franja "Inspírate" |
| `/images` | Generador de imágenes (acepta `?prompt=` y `?negative=` para precargar el texto, máx. 1000 caracteres) |
| `/subscribe` | Elegir plan (`?plan=PE\|INTL`, si no por zona horaria), obtener el código e instrucciones de pago; pestaña "Ya tengo un código" (`?tab=code`). Con un código guardado redirige a `/account` |
| `/account` | Mi plan: estado, uso de hoy, renovación y "olvidar código". Sin código redirige a `/subscribe` |
| `/gallery` | Galería de inspiración (filtro en `?cat=portraits\|landscapes\|creatures\|scenes`) |
| `/settings` | Idioma, suscripción y enlaces legales |
| `/terms`, `/privacy` | Términos y política de privacidad |
| `/admin` | Panel de administración (carga diferida, fuera de la navegación, `noindex`). El token se guarda solo en `sessionStorage` |

## API utilizada

Todas las llamadas pasan por `src/services/api.ts`: timeout de 200 s para `/generate` y 15 s para el resto, y errores normalizados en `ApiError {status, code, message}` a partir del formato `{"error": {"code", "message"}}` del backend. Los mensajes que ve el usuario salen de `errors.<CODE>` en i18n.

| Método | Endpoint | Uso |
|---|---|---|
| `GET` | `/plans` | Planes, precios, límite diario, días por pago, horario de soporte |
| `POST` | `/subscriptions` | Crea la suscripción pendiente y devuelve el código y las instrucciones de pago |
| `GET` | `/subscriptions/{code}` | Estado, plan, fin del periodo, uso de hoy y pago pendiente |
| `POST` | `/subscriptions/{code}/renew` | Inicia una renovación (nuevo pago pendiente) |
| `POST` | `/upload/image` | Sube la imagen de referencia (`multipart/form-data`) y devuelve un `uploadId` de un solo uso |
| `POST` | `/generate` | Genera la imagen con el código de suscripción; devuelve la imagen como data URL y el cupo del día |
| `GET` | `/admin/payments` | Pagos (por defecto pendientes), paginados |
| `POST` | `/admin/payments/{id}/approve` · `/reject` | Aprueba (ID de transacción de PayPal + monto recibido) o rechaza un pago |
| `GET` | `/admin/subscriptions` | Búsqueda de suscripciones por código o contacto y estado |
| `POST` | `/admin/subscriptions/manual` | Crea una suscripción activa sin pago |
| `POST` | `/admin/subscriptions/{code}/extend` · `/cancel` · `/reset-devices` | Acciones sobre una suscripción |
| `GET` | `/admin/stats` | Activas por plan, ingresos, imágenes por día, pendientes y por vencer |

Las rutas `/admin/*` envían `Authorization: Bearer <token>`; un 401 devuelve al login.

## Probar en local con el backend

1. Backend (`../DreamDuel-BackEnd-Web`): crea su `.env` con al menos `ENVIRONMENT=development`, `ADMIN_TOKEN` (32+ caracteres), `PAYPAL_ME_USERNAME` y `MODAL_COMFYUI_URL`, y arráncalo en el puerto 8000 con `make dev` (o `.\scripts\dev.ps1 dev` en Windows). En desarrollo permite CORS desde `localhost`.
2. Frontend: `npm run dev` sin `VITE_API_URL` usa `http://localhost:8000/api`.
3. Flujo: `/subscribe` → obtener código → en `/admin` (con el `ADMIN_TOKEN`) aprobar el pago → la pestaña de `/subscribe` o `/account` detecta la activación en ≤ 30 s → generar en `/images`.

## Galería

Los ejemplos están en `src/data/gallery.ts` y sus imágenes van en `public/gallery/<id>.webp` (800 × 1000, < 150 KB). Mientras falte una imagen, su tarjeta muestra un placeholder animado. Cómo producirlas: [scripts/gallery-README.md](scripts/gallery-README.md).

## Despliegue

Vercel. `vercel.json` mantiene la reescritura de la SPA a `index.html` y añade las cabeceras de seguridad: Content-Security-Policy (la app, la API y Microsoft Clarity), `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` y `X-Robots-Tag: noindex` en `/admin`. **Si cambia el dominio de la API, actualiza `connect-src` en la CSP.**

Define `VITE_API_URL` y `VITE_SUPPORT_EMAIL` en las variables de entorno del proyecto en Vercel. `public/robots.txt` bloquea `/admin` y `public/sitemap.xml` lista las rutas públicas.

El CI de GitHub Actions ejecuta lint, type-check, tests y build en cada push y pull request. Dependabot propone actualizaciones semanales de npm y de GitHub Actions.