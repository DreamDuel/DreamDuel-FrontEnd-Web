<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { PhotoIcon } from '@heroicons/vue/24/solid';

defineProps<{
  disabled: boolean;
  generating: boolean;
  /** Por qué está deshabilitado (se lee también con lector de pantalla) */
  hint?: string;
}>();
const emit = defineEmits<{ generate: [] }>();
const { t } = useI18n();
</script>

<template>
  <div>
    <button
      type="button"
      data-testid="generate-button"
      :disabled="disabled"
      :aria-describedby="hint ? 'generate-hint' : undefined"
      :aria-busy="generating"
      :class="[
        'w-full py-5 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-3',
        disabled
          ? 'bg-background-elevated text-text-secondary cursor-not-allowed'
          : 'bg-gradient-to-r from-primary to-accent-teal text-white hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 active:scale-95'
      ]"
      @click="emit('generate')"
    >
      <template v-if="generating">
        <svg class="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>{{ t('imageGenerator.generating') }}</span>
      </template>
      <template v-else>
        <PhotoIcon class="h-6 w-6" aria-hidden="true" />
        <span>{{ t('imageGenerator.generateButton') }}</span>
      </template>
    </button>
    <p v-if="hint && !generating" id="generate-hint" class="mt-2 text-center text-xs sm:text-sm text-warning">{{ hint }}</p>
    <slot />
  </div>
</template>
