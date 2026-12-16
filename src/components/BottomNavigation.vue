<script setup lang="ts">
import { HomeIcon, PhotoIcon, Cog6ToothIcon, StarIcon, CreditCardIcon } from '@heroicons/vue/24/outline';
import {
  HomeIcon as HomeIconSolid,
  PhotoIcon as PhotoIconSolid,
  Cog6ToothIcon as Cog6ToothIconSolid,
  StarIcon as StarIconSolid,
  CreditCardIcon as CreditCardIconSolid
} from '@heroicons/vue/24/solid';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { computed } from 'vue';
import PlanStatusDot from './PlanStatusDot.vue';
import { useSubscription } from '@/composables/useSubscription';

const route = useRoute();
const { t } = useI18n();
const sub = useSubscription();

const currentTab = computed(() => {
  switch (route.name) {
    case 'images':
      return 'images';
    case 'gallery':
      return 'gallery';
    case 'subscribe':
    case 'account':
      return 'plan';
    case 'settings':
      return 'settings';
    default:
      return 'home';
  }
});

const navItems = computed(() => [
  { id: 'home', label: t('nav.home'), icon: HomeIcon, iconSolid: HomeIconSolid, path: '/' },
  { id: 'images', label: t('nav.images'), icon: PhotoIcon, iconSolid: PhotoIconSolid, path: '/images' },
  { id: 'gallery', label: t('nav.gallery'), icon: StarIcon, iconSolid: StarIconSolid, path: '/gallery' },
  { id: 'plan', label: t('nav.plan'), icon: CreditCardIcon, iconSolid: CreditCardIconSolid, path: sub.hasCode.value ? '/account' : '/subscribe' },
  { id: 'settings', label: t('nav.settings'), icon: Cog6ToothIcon, iconSolid: Cog6ToothIconSolid, path: '/settings' }
]);
</script>

<template>
  <!-- Mobile Bottom Navigation (visible only on mobile) -->
  <nav class="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background-elevated/95 backdrop-blur-lg border-t border-white/10" :aria-label="t('nav.main')">
    <div class="flex items-center justify-around h-16">
      <router-link
        v-for="item in navItems"
        :key="item.id"
        :to="item.path"
        class="flex flex-col items-center justify-center flex-1 h-full transition-colors relative focus-visible:outline-none focus-visible:bg-white/5"
        :class="[currentTab === item.id ? 'text-primary' : 'text-text-secondary hover:text-text-primary']"
        :aria-current="currentTab === item.id ? 'page' : undefined"
      >
        <!-- Active indicator -->
        <div v-if="currentTab === item.id" class="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-b-full" />

        <!-- Icon -->
        <span class="relative">
          <component :is="currentTab === item.id ? item.iconSolid : item.icon" class="h-6 w-6 mb-1" aria-hidden="true" />
          <PlanStatusDot v-if="item.id === 'plan'" :status="sub.status.value" class="absolute -top-0.5 -right-1" />
        </span>

        <!-- Label -->
        <span class="text-xs font-medium">{{ item.label }}</span>
      </router-link>
    </div>
  </nav>
</template>
