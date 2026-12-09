// Configuración de la app leída de variables de entorno (ver .env.example)

/** Backend local por defecto en desarrollo (uvicorn en el puerto 8000) */
const DEV_API_URL = 'http://localhost:8000/api';

/**
 * URL base del backend, incluyendo el prefijo /api.
 * En el build de producción es obligatoria: vite.config.ts hace fallar el build si falta.
 */
export const API_URL = (import.meta.env.VITE_API_URL?.trim() || DEV_API_URL).replace(/\/+$/, '');

/** URL pública del sitio (canonical, Open Graph y sitemap) */
export const SITE_URL = 'https://www.dreamduel.lat';

/** Solo para desarrollo y tests: dominio reservado, nunca llega a producción */
const DEV_SUPPORT_EMAIL = 'soporte@example.com';

/**
 * Único correo de contacto (soporte, privacidad, legales y mensajes de error).
 * En el build de producción VITE_SUPPORT_EMAIL es obligatoria: vite.config.ts hace fallar el build si falta.
 */
export const SUPPORT_EMAIL = import.meta.env.VITE_SUPPORT_EMAIL?.trim() || DEV_SUPPORT_EMAIL;

/** Proyecto de Microsoft Clarity (analítica; nunca se carga en /admin) */
export const CLARITY_PROJECT_ID = 'w944dsdruo';

/** Dispositivos por código. Refleja MAX_DEVICES del backend, que no lo expone en la API */
export const MAX_DEVICES = 3;

/** Largo máximo del prompt y del negative prompt (igual que en el backend) */
export const PROMPT_MAX_LENGTH = 1000;

/** Largo mínimo del prompt para habilitar la generación */
export const PROMPT_MIN_LENGTH = 3;

/** Tamaño máximo de la imagen de referencia (igual que UPLOAD_MAX_BYTES del backend) */
export const MAX_REFERENCE_BYTES = 5 * 1024 * 1024;

/** Formatos de imagen de referencia que acepta el backend */
export const REFERENCE_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
