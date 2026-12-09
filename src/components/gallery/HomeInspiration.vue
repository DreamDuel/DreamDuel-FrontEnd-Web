<script setup lang="ts">
import { shallowRef } from 'vue';
import { useI18n } from 'vue-i18n';
import { ArrowRightIcon } from '@heroicons/vue/24/outline';
import GalleryCard from './GalleryCard.vue';
import GalleryLightbox from './GalleryLightbox.vue';
import { GALLERY_ITEMS, HOME_HIGHLIGHT_IDS, type GalleryItem } from '@/data/gallery';

const { t } = useI18n();
const highlights = HOME_HIGHLIGHT_IDS.map((id) => GALLERY_ITEMS.find((item) => item.id === id)).filter((item): item is GalleryItem => !!item);
const selected = shallowRef<GalleryItem | null>(null);
</script>

<template>
  <section class="relative py-12 sm:py-16 px-4" aria-labelledby="home-inspiration-title" data-testid="home-inspiration">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
        <div>
          <h2 id="home-inspiration-title" class="text-2xl sm:text-3xl font-bold text-text-primary">{{ t('home.inspiration.title') }}</h2>
          <p class="text-text-secondary mt-1">{{ t('home.inspiration.subtitle') }}</p>
        </div>
        <router-link to="/gallery" class="inline-flex items-center gap-1.5 text-primary-light font-semibold hover:text-primary">
          {{ t('home.inspiration.seeAll') }}
          <ArrowRightIcon class="h-4 w-4" aria-hidden="true" />
        </router-link>
      </div>
      <ul class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <li v-for="item in highlights" :key="item.id">
          <GalleryCard :item="item" @open="selected = $event" />
        </li>
      </ul>
    </div>
    <GalleryLightbox :item="selected" @close="selected = null" />
  </section>
</template>
