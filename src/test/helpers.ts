import { h, type Component } from 'vue';
import { mount, flushPromises, type ComponentMountingOptions } from '@vue/test-utils';
import { createMemoryHistory, createRouter, type RouteRecordRaw } from 'vue-router';
import i18n from '@/i18n';
import type { SubscriptionState } from '@/services/types';

const Stub = { render: () => h('div') };

/** Router en memoria con las mismas rutas con nombre que la app, sin cargar las vistas reales */
export function makeRouter(extra: RouteRecordRaw[] = []) {
  const names = ['home', 'images', 'subscribe', 'account', 'gallery', 'settings', 'admin', 'terms', 'privacy'];
  const routes: RouteRecordRaw[] = [
    ...extra,
    ...names
      .filter((name) => !extra.some((route) => route.name === name))
      .map((name) => ({ path: name === 'home' ? '/' : `/${name === 'images' ? 'images' : name}`, name, component: Stub }))
  ];
  return createRouter({ history: createMemoryHistory(), routes });
}

/** Monta un componente con i18n (en español) y router, ya navegado a `path` */
export async function mountWithApp<T extends Component>(
  component: T,
  { path = '/', routes = [], ...options }: { path?: string; routes?: RouteRecordRaw[] } & ComponentMountingOptions<T> = {}
) {
  i18n.global.locale.value = 'es';
  const router = makeRouter(routes);
  await router.push(path);
  await router.isReady();
  const wrapper = mount(component, {
    attachTo: document.body,
    ...options,
    global: { plugins: [router, i18n], ...(options.global ?? {}) }
  } as ComponentMountingOptions<T>);
  await flushPromises();
  return { wrapper, router };
}

export const PLANS_RESPONSE = {
  plans: [
    { id: 'PE' as const, priceUsd: '4.50', display: 'S/15', label: 'Perú' },
    { id: 'INTL' as const, priceUsd: '5.00', display: '$5', label: 'Internacional' }
  ],
  currency: 'USD',
  dailyLimit: 20,
  subscriptionDays: 30,
  supportHours: 'Lunes a sábado, 9:00 a 21:00 (hora de Lima)',
  estimatedWait: 'Normalmente menos de 2 horas'
};

export function subscriptionState(overrides: Partial<SubscriptionState> = {}): SubscriptionState {
  return {
    code: 'DD-ABCD-EFGH',
    status: 'active',
    plan: 'PE',
    periodEnd: '2027-01-08T15:00:00Z',
    daysLeft: 30,
    usage: { used: 3, limit: 20, resetsAt: '2026-12-10T05:00:00Z' },
    pendingPayment: null,
    ...overrides
  };
}

/** Controla document.visibilityState y dispara visibilitychange */
export function setVisibility(state: 'visible' | 'hidden') {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
  document.dispatchEvent(new Event('visibilitychange'));
}
