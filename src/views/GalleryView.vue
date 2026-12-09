<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import GalleryCard from '@/components/gallery/GalleryCard.vue';
import GalleryLightbox from '@/components/gallery/GalleryLightbox.vue';
import { useGalleryFilter } from '@/composables/useGalleryFilter';
import { GALLERY_CATEGORIES } from '@/data/gallery';

const { t } = useI18n();
const { category, items, setCategory, selected } = useGalleryFilter();

const chip = (active: boolean) => [
  'px-4 py-2 rounded-full text-sm font-semibold border transition-colors',
  active ? 'bg-primary-dark border-primary-dark text-white' : 'border-white/10 text-text-secondary hover:text-text-primary hover:border-primary/50'
];
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-background-deep via-background-elevated to-background-deep flex flex-col pt-12 md:pt-20 px-4 pb-24">
    <div class="max-w-7xl mx-auto w-full flex-1">
      <div class="text-center mb-8">
        <h1 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent-teal text-transparent bg-clip-text inline-block mb-4">
          {{ t('nav.gallery') }}
        </h1>
        <p class="text-text-secondary text-lg max-w-2xl mx-auto">{{ t('nav.gallerySubtitle') }}</p>
      </div>

      <div role="group" :aria-label="t('gallery.filterLabel')" class="flex flex-wrap justify-center gap-2 mb-8" data-testid="gallery-filters">
        <button type="button" :class="chip(!category)" :aria-pressed="!category" @click="setCategory(null)">
          {{ t('gallery.categories.all') }}
        </button>
        <button v-for="name in GALLERY_CATEGORIES" :key="name" type="button" :class="chip(category === name)" :aria-pressed="category === name" :data-cat="name" @click="setCategory(name)">
          {{ t(`gallery.categories.${name}`) }}
        </button>
      </div>

      <ul class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" :aria-label="t('gallery.gridLabel')">
        <li v-for="item in items" :key="item.id">
          <GalleryCard :item="item" @open="selected = $event" />
        </li>
      </ul>
    </div>

    <GalleryLightbox :item="selected" @close="selected = null" />
  </div>
</template>
