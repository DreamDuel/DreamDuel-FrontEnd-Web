/// <reference types="vitest/config" />
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  // Sin estas variables el build de producción apuntaría a ninguna parte: mejor fallar aquí.
  if (command === 'build' && mode === 'production') {
    const problems: string[] = []
    if (!env.VITE_API_URL?.trim()) {
      problems.push(
        'Falta VITE_API_URL (URL del backend incluyendo /api).\n' +
          '  Ejemplo: VITE_API_URL=https://dreamduel-backend-web.onrender.com/api'
      )
    }
    const supportEmail = env.VITE_SUPPORT_EMAIL?.trim()
    if (!supportEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supportEmail)) {
      problems.push(
        `${supportEmail ? 'VITE_SUPPORT_EMAIL no es un email válido' : 'Falta VITE_SUPPORT_EMAIL'} (correo de soporte que ven los usuarios).\n` +
          '  Ejemplo: VITE_SUPPORT_EMAIL=soporte@tudominio.com'
      )
    }
    if (problems.length) {
      throw new Error(
        '\n\nVariables obligatorias en el build de producción:\n- ' +
          problems.join('\n- ') +
          '\nDefínelas en .env (local) o en las variables de entorno de Vercel.\n'
      )
    }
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
