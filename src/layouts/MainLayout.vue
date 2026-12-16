<script setup lang="ts">
import { Cog6ToothIcon, CreditCardIcon, PhotoIcon, StarIcon } from '@heroicons/vue/24/outline';
import BottomNavigation from '@/components/BottomNavigation.vue';
import PlanStatusDot from '@/components/PlanStatusDot.vue';
import { useSubscription } from '@/composables/useSubscription';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const sub = useSubscription();

const linkClass =
  'flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors font-medium rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 px-1';
</script>

<template>
  <div class="min-h-screen bg-background-deep">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary-dark focus:text-white focus:font-semibold"
    >
      {{ t('nav.skipToContent') }}
    </a>

    <!-- Desktop Navbar (hidden on mobile) -->
    <nav class="hidden md:block fixed top-0 left-0 right-0 z-50 bg-background-elevated/80 backdrop-blur-md border-b border-white/10" :aria-label="t('nav.main')">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <router-link to="/" class="flex items-center space-x-2 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70">
            <img src="/Logo.png" alt="" class="h-12 w-auto transition-transform group-hover:scale-110" />
            <span class="text-3xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent drop-shadow-sm">
              DreamDuel
            </span>
          </router-link>

          <!-- Navigation Links -->
          <div class="flex items-center space-x-8">
            <router-link to="/" :class="linkClass" exact-active-class="!text-primary">
              <span>{{ t('nav.home') }}</span>
            </router-link>
            <router-link to="/images" :class="linkClass" active-class="!text-primary">
              <PhotoIcon class="h-5 w-5" aria-hidden="true" />
              <span>{{ t('nav.images') }}</span>
            </router-link>
            <router-link to="/gallery" :class="linkClass" active-class="!text-primary">
              <StarIcon class="h-5 w-5" aria-hidden="true" />
              <span>{{ t('nav.gallery') }}</span>
            </router-link>
            <router-link :to="sub.hasCode.value ? '/account' : '/subscribe'" :class="linkClass" active-class="!text-primary">
              <CreditCardIcon class="h-5 w-5" aria-hidden="true" />
              <span>{{ t('nav.plan') }}</span>
              <PlanStatusDot :status="sub.status.value" />
            </router-link>
          </div>

          <!-- Settings Button -->
          <div class="flex items-center">
            <router-link
              to="/settings"
              :aria-label="t('nav.settings')"
              class="p-2 text-text-secondary hover:text-primary transition-colors hover:bg-background-card rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
              active-class="!text-primary"
            >
              <Cog6ToothIcon class="h-6 w-6" aria-hidden="true" />
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Mobile Navbar (hidden on desktop) -->
    <header class="md:hidden fixed top-0 left-0 right-0 z-50 bg-background-elevated/80 backdrop-blur-md border-b border-white/10">
      <div class="px-4 h-14 flex items-center justify-center">
        <router-link to="/" class="flex items-center space-x-2">
          <img src="/Logo.png" alt="" class="h-10 w-auto" />
          <span class="text-2xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent drop-shadow-sm">
            DreamDuel
          </span>
        </router-link>
      </div>
    </header>

    <!-- Main Content -->
    <main id="main-content" tabindex="-1" class="pt-14 md:pt-16 pb-16 md:pb-0 outline-none">
      <slot />
    </main>

    <!-- Mobile Bottom Navigation -->
    <BottomNavigation />
  </div>
</template>
