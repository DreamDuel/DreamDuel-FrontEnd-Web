<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import GalleryImage from './GalleryImage.vue';
import type { GalleryItem } from '@/data/gallery';

defineProps<{ item: GalleryItem }>();
const emit = defineEmits<{ open: [item: GalleryItem] }>();
const { t } = useI18n();
</script>

<template>
  <button
    type="button"
    class="group block w-full text-left bg-background-card rounded-xl border border-white/5 overflow-hidden shadow-xl hover:scale-[1.02] motion-reduce:hover:scale-100 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-deep"
    :aria-label="t('gallery.openItem', { title: t(item.titleKey) })"
    :data-testid="`gallery-card-${item.id}`"
    @click="emit('open', item)"
  >
    <div class="aspect-[4/5] relative">
      <GalleryImage :src="item.image" :alt="t(item.altKey)" />
      <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/85 to-transparent">
        <p class="text-white font-semibold leading-tight">{{ t(item.titleKey) }}</p>
        <p class="text-xs text-white/80 mt-0.5">{{ t(`gallery.categories.${item.category}`) }}</p>
      </div>
    </div>
  </button>
</template>
