import { watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { SITE_URL } from '@/config';
import { applyHead } from '@/utils/head';

const SITE_NAME = 'DreamDuel';
const OG_LOCALES: Record<string, string> = { es: 'es_PE', en: 'en_US' };

/**
 * Mantiene title, description, Open Graph, Twitter card, canonical y robots
 * al día con la ruta (meta.seo) y el idioma. Se llama una vez en App.vue.
 */
export function useRouteHead() {
  const route = useRoute();
  const { t, te, locale } = useI18n();

  watch(
    () => [route.name, route.path, locale.value] as const,
    () => {
      const key = route.meta.seo ?? 'home';
      const page = t(`seo.${key}.title`);
      const title = key === 'home' ? `${SITE_NAME} · ${page}` : `${page} · ${SITE_NAME}`;
      const description = te(`seo.${key}.description`) ? t(`seo.${key}.description`) : t('seo.home.description');
      applyHead({
        title,
        description,
        url: `${SITE_URL}${route.path === '/' ? '/' : route.path}`,
        ogLocale: OG_LOCALES[locale.value] ?? 'es_PE',
        robots: route.meta.robots
      });
    },
    { immediate: true }
  );
}
