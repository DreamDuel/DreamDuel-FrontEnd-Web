<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import BaseModal from './BaseModal.vue';

defineProps<{
  open: boolean;
  message: string;
  /** Texto del botón de acción opcional (p. ej. "Reintentar") */
  actionLabel?: string;
}>();

const emit = defineEmits<{ close: []; action: [] }>();
const { t } = useI18n();
</script>

<template>
  <BaseModal
    :open="open"
    role="alertdialog"
    describedby="error-dialog-message"
    overlay-class="bg-black/60"
    panel-class="bg-background-card rounded-2xl p-6 max-w-md w-full border-2 border-error/50"
    @close="emit('close')"
  >
    <template #default="{ titleId }">
      <h2 :id="titleId" class="text-xl font-bold text-error mb-4">
        <span aria-hidden="true">⚠️ </span>{{ t('common.error') }}
      </h2>
      <p id="error-dialog-message" class="text-text-secondary mb-6">{{ message }}</p>
      <slot />
      <div class="flex flex-col sm:flex-row gap-3">
        <button
          v-if="actionLabel"
          type="button"
          data-autofocus
          class="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-accent-teal hover:shadow-lg hover:shadow-primary/30 text-white font-semibold rounded-xl transition-all"
          @click="emit('action')"
        >
          {{ actionLabel }}
        </button>
        <button
          type="button"
          class="flex-1 px-6 py-3 bg-error hover:bg-error/80 text-white font-semibold rounded-xl transition-colors"
          @click="emit('close')"
        >
          {{ t('common.close') }}
        </button>
      </div>
    </template>
  </BaseModal>
</template>
