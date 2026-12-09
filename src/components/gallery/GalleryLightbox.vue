<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { SparklesIcon, XMarkIcon } from '@heroicons/vue/24/solid';
import BaseModal from '../BaseModal.vue';
import CopyButton from '../CopyButton.vue';
import GalleryImage from './GalleryImage.vue';
import { createLikeThisLocation, type GalleryItem } from '@/data/gallery';

defineProps<{ item: GalleryItem | null }>();
const emit = defineEmits<{ close: [] }>();
const { t } = useI18n();
</script>

<template>
  <BaseModal
    :open="!!item"
    panel-class="bg-background-card rounded-2xl max-w-3xl w-full max-h-[95vh] overflow-y-auto border border-white/10 shadow-2xl"
    @close="emit('close')"
  >
    <template #default="{ titleId }">
      <div v-if="item" class="grid md:grid-cols-2" data-testid="gallery-lightbox">
        <div class="aspect-[4/5] bg-background-deep md:rounded-l-2xl rounded-t-2xl md:rounded-tr-none overflow-hidden">
          <GalleryImage :src="item.image" :alt="t(item.altKey)" eager />
        </div>
        <div class="p-5 sm:p-6 flex flex-col">
          <div class="flex items-start justify-between gap-3 mb-1">
            <h2 :id="titleId" class="text-xl sm:text-2xl font-bold text-text-primary">{{ t(item.titleKey) }}</h2>
            <button
              type="button"
              :aria-label="t('common.close')"
              class="p-2 -mr-2 -mt-1 rounded-full text-text-secondary hover:text-text-primary hover:bg-white/5"
              @click="emit('close')"
            >
              <XMarkIcon class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <p class="text-sm text-text-secondary mb-4">{{ t(`gallery.categories.${item.category}`) }}</p>

          <p class="text-xs font-semibold text-primary-light uppercase tracking-wider mb-1">{{ t('gallery.prompt') }}</p>
          <p class="text-sm text-text-primary leading-relaxed break-words mb-3" data-testid="gallery-prompt">{{ item.prompt }}</p>
          <template v-if="item.negativePrompt">
            <p class="text-xs font-semibold text-primary-light uppercase tracking-wider mb-1">{{ t('gallery.negativePrompt') }}</p>
            <p class="text-sm text-text-secondary leading-relaxed break-words mb-4">{{ item.negativePrompt }}</p>
          </template>

          <div class="mt-auto flex flex-col sm:flex-row gap-2 pt-2">
            <CopyButton :text="item.prompt" :label="t('gallery.copyPrompt')" />
            <router-link
              :to="createLikeThisLocation(item)"
              data-autofocus
              data-testid="create-like-this"
              class="inline-flex flex-1 items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-primary-light text-white font-semibold text-sm hover:shadow-lg hover:shadow-primary/30 transition-shadow"
              @click="emit('close')"
            >
              <SparklesIcon class="h-4 w-4" aria-hidden="true" />
              {{ t('gallery.createLikeThis') }}
            </router-link>
          </div>
        </div>
      </div>
    </template>
  </BaseModal>
</template>
