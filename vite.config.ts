/// <reference types="vitest/config" />
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  // Sin URL de la API, el build de producción apuntaría a ninguna parte: mejor fallar aquí.
  if (command === 'build' && mode === 'production' && !env.VITE_API_URL?.trim()) {
    throw new Error(
      '\n\nFalta VITE_API_URL: es obligatoria en el build de producción.\n' +
        'Defínela en .env (local) o en las variables de entorno de Vercel, incluyendo /api.\n' +
        'Ejemplo: VITE_API_URL=https://dreamduel-backend-web.onrender.com/api\n'
    )
  }

  return {
    plugins: [
      // Las rutas absolutas (/Logo.png) son de public/: se sirven tal cual, sin importarlas como módulo
      vue({ template: { transformAssetUrls: { includeAbsolute: false } } }),
      // En los tests los mensajes se compilan en tiempo de ejecución, así se pueden inspeccionar como texto
      mode !== 'test' &&
        VueI18nPlugin({
          include: [fileURLToPath(new URL('./src/locales/**', import.meta.url))]
        })
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    test: {
      environment: 'happy-dom',
      restoreMocks: true,
      unstubGlobals: true
    }
  }
})
