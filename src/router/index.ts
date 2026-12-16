import { createRouter, createWebHistory } from 'vue-router';
import { useSubscription } from '@/composables/useSubscription';

declare module 'vue-router' {
  interface RouteMeta {
    hideNavigation?: boolean;
    /** Contenido de <meta name="robots"> para la ruta */
    robots?: string;
    /** Clave de seo.<clave>.title/description en i18n */
    seo?: string;
  }
}

const hasSubscriptionCode = () => useSubscription().hasCode.value;

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: { seo: 'home' }
    },
    {
      path: '/home',
      redirect: '/'
    },
    {
      path: '/images',
      name: 'images',
      component: () => import('@/views/ImageGeneratorView.vue'),
      meta: { seo: 'images' }
    },
    {
      path: '/subscribe',
      name: 'subscribe',
      component: () => import('@/views/SubscribeView.vue'),
      meta: { seo: 'subscribe' },
      // Con un código ya guardado, lo que toca es ver la suscripción
      beforeEnter: () => (hasSubscriptionCode() ? { name: 'account' } : true)
    },
    {
      path: '/account',
      name: 'account',
      component: () => import('@/views/AccountView.vue'),
      meta: { seo: 'account' },
      beforeEnter: () => (hasSubscriptionCode() ? true : { name: 'subscribe' })
    },
    {
      path: '/gallery',
      name: 'gallery',
      component: () => import('@/views/GalleryView.vue'),
      meta: { seo: 'gallery' }
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/views/SettingsView.vue'),
      meta: { seo: 'settings' }
    },
    {
      path: '/terms',
      name: 'terms',
      component: () => import('@/views/LegalView.vue'),
      props: { doc: 'terms' },
      meta: { hideNavigation: true, seo: 'terms' }
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('@/views/LegalView.vue'),
      props: { doc: 'privacy' },
      meta: { hideNavigation: true, seo: 'privacy' }
    },
    {
      // Panel de administración: carga diferida, fuera de la navegación y sin indexar
      path: '/admin',
      name: 'admin',
      component: () => import('@/views/AdminView.vue'),
      meta: { hideNavigation: true, robots: 'noindex, nofollow', seo: 'admin' }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 };
  }
});

export default router;
