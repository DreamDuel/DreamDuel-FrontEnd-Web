<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { ArrowDownTrayIcon, SparklesIcon, XMarkIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/solid';
import BaseModal from './BaseModal.vue';

defineProps<{
  open: boolean;
  imageUrl: string;
  prompt: string;
}>();

const emit = defineEmits<{ close: []; download: [] }>();
const { t } = useI18n();
</script>

<template>
  <BaseModal
    :open="open"
    :close-on-backdrop="false"
    describedby="result-modal-warning"
    overlay-class="bg-black/90 backdrop-blur-sm"
    panel-class="bg-gradient-to-br from-background-card via-background-elevated to-background-card rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[95vh] flex flex-col border-2 border-primary/20 shadow-2xl shadow-primary/10"
    @close="emit('close')"
  >
    <template #default="{ titleId }">
      <button
        type="button"
        :aria-label="t('common.close')"
        class="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 sm:p-2.5 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-all hover:scale-110 group"
        @click="emit('close')"
      >
        <XMarkIcon class="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-primary transition-colors" aria-hidden="true" />
      </button>

      <div class="p-4 sm:p-6 md:p-8 flex-1 flex flex-col overflow-y-auto">
        <div class="text-center mb-3 sm:mb-4">
          <div class="inline-flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-primary/20 to-accent-crimson/20 rounded-full border border-primary/30 mb-1 sm:mb-2">
            <SparklesIcon class="w-4 h-4 sm:w-6 sm:h-6 text-primary animate-pulse" aria-hidden="true" />
            <h2 :id="titleId" class="text-lg sm:text-2xl font-bold bg-gradient-to-r from-primary to-accent-crimson bg-clip-text text-transparent">
              {{ t('imageGenerator.resultModal.title') }}
            </h2>
          </div>
          <p class="text-text-secondary text-xs sm:text-sm mt-1 sm:mt-2">{{ t('imageGenerator.resultModal.subtitle') }}</p>
        </div>

        <div class="relative mb-3 sm:mb-4 rounded-xl sm:rounded-2xl overflow-hidden border-2 sm:border-4 border-white/5 shadow-2xl flex-shrink-0">
          <div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent-crimson/5"></div>
          <img data-clarity-mask="True" :src="imageUrl" :alt="prompt" class="w-full h-auto max-h-[50vh] sm:max-h-[55vh] object-contain relative z-10" />
        </div>

        <div class="mb-6 p-5 bg-gradient-to-br from-background-elevated to-background-card rounded-xl border border-white/10 backdrop-blur-sm">
          <div class="flex items-center gap-2 mb-2">
            <div class="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true"></div>
            <p class="text-xs font-semibold text-primary-light uppercase tracking-wider">{{ t('imageGenerator.resultModal.promptUsed') }}</p>
          </div>
          <p class="text-sm text-text-primary leading-relaxed break-words" data-clarity-mask="True">{{ prompt }}</p>
        </div>

        <button
          type="button"
          data-autofocus
          class="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-primary via-primary-light to-accent-crimson hover:from-primary-light hover:via-accent-crimson hover:to-primary text-white font-bold text-lg rounded-xl transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-2xl hover:shadow-primary/50 hover:scale-105 active:scale-95 group"
          @click="emit('download')"
        >
          <ArrowDownTrayIcon class="w-6 h-6 group-hover:animate-bounce" aria-hidden="true" />
          {{ t('imageGenerator.resultModal.downloadButton') }}
        </button>

        <div id="result-modal-warning" class="text-center mt-4 p-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-lg border-2 border-amber-500/30">
          <p class="text-sm font-semibold text-amber-400 flex items-center justify-center gap-2 mb-1">
            <ExclamationTriangleIcon class="w-5 h-5 animate-pulse" aria-hidden="true" />
            {{ t('imageGenerator.resultModal.warningTitle') }}
          </p>
          <p class="text-xs text-text-secondary">{{ t('imageGenerator.resultModal.warningText') }}</p>
        </div>

        <slot name="footer" />
      </div>
    </template>
  </BaseModal>
</template>
