import { createRouter, createWebHistory } from 'vue-router';
import { useSubscription } from '@/composables/useSubscription';
import { setRobots } from '@/utils/head';

declare module 'vue-router' {
  interface RouteMeta {
    hideNavigation?: boolean;
    /** Contenido de <meta name="robots"> para la ruta */
    robots?: string;
  }
}

const hasSubscriptionCode = () => useSubscription().hasCode.value;

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue')
    },
    {
      path: '/home',
      redirect: '/'
    },
    {
      path: '/images',
      name: 'images',
      component: () => import('@/views/ImageGeneratorView.vue')
    },
    {
      path: '/subscribe',
      name: 'subscribe',
      component: () => import('@/views/SubscribeView.vue'),
      // Con un código ya guardado, lo que toca es ver la suscripción
      beforeEnter: () => (hasSubscriptionCode() ? { name: 'account' } : true)
    },
    {
      path: '/account',
      name: 'account',
      component: () => import('@/views/AccountView.vue'),
      beforeEnter: () => (hasSubscriptionCode() ? true : { name: 'subscribe' })
    },
    {
      path: '/gallery',
      name: 'gallery',
      component: () => import('@/views/GalleryView.vue')
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/views/SettingsView.vue')
    },
    {
      path: '/terms',
      name: 'terms',
      component: () => import('@/views/LegalView.vue'),
      props: { doc: 'terms' },
      meta: { hideNavigation: true }
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('@/views/LegalView.vue'),
      props: { doc: 'privacy' },
      meta: { hideNavigation: true }
    },
    {
      // Panel de administración: carga diferida, fuera de la navegación y sin indexar
      path: '/admin',
      name: 'admin',
      component: () => import('@/views/AdminView.vue'),
      meta: { hideNavigation: true, robots: 'noindex, nofollow' }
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

router.afterEach((to) => {
  setRobots(to.meta.robots);
});

export default router;
