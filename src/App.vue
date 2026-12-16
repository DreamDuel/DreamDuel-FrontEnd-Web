<script setup lang="ts">
import { computed } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import MainLayout from '@/layouts/MainLayout.vue';
import ActivationToast from '@/components/ActivationToast.vue';
import { useRouteHead } from '@/composables/useRouteHead';
import { useSubscriptionSync } from '@/composables/useSubscription';

const route = useRoute();
const hideLayout = computed(() => route.meta.hideNavigation);

// Título, descripción, Open Graph y robots por ruta e idioma
useRouteHead();

// Polling del pago pendiente y refresco al volver a la pestaña, para toda la app
useSubscriptionSync();
</script>

<template>
  <RouterView v-slot="{ Component }">
    <template v-if="!hideLayout">
      <MainLayout>
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </MainLayout>
    </template>
    <template v-else>
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </template>
  </RouterView>
  <ActivationToast />
</template>

<style>
/* Page transitions */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
