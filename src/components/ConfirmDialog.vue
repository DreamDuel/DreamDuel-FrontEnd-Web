<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import BaseModal from './BaseModal.vue';

withDefaults(
  defineProps<{
    open: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    cancelLabel?: string;
    danger?: boolean;
    busy?: boolean;
  }>(),
  { cancelLabel: undefined, danger: false, busy: false }
);

const emit = defineEmits<{ confirm: []; cancel: [] }>();
const { t } = useI18n();
</script>

<template>
  <BaseModal
    :open="open"
    role="alertdialog"
    describedby="confirm-dialog-message"
    overlay-class="bg-black/70 backdrop-blur-sm"
    panel-class="bg-background-card rounded-2xl p-6 max-w-md w-full border border-white/10 shadow-2xl"
    @close="emit('cancel')"
  >
    <template #default="{ titleId }">
      <h2 :id="titleId" class="text-xl font-bold text-text-primary mb-3">{{ title }}</h2>
      <p id="confirm-dialog-message" class="text-text-secondary mb-6">{{ message }}</p>
      <slot />
      <div class="flex flex-col-reverse sm:flex-row gap-3">
        <button
          type="button"
          data-autofocus
          class="flex-1 px-5 py-3 rounded-xl border border-white/10 bg-background-elevated text-text-primary font-semibold hover:bg-background-elevated/70 transition-colors"
          @click="emit('cancel')"
        >
          {{ cancelLabel ?? t('common.cancel') }}
        </button>
        <button
          type="button"
          :disabled="busy"
          class="flex-1 px-5 py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-60 disabled:cursor-wait"
          :class="danger ? 'bg-error hover:bg-error/80' : 'bg-gradient-to-r from-primary to-accent-teal hover:shadow-lg hover:shadow-primary/30'"
          @click="emit('confirm')"
        >
          {{ confirmLabel }}
        </button>
      </div>
    </template>
  </BaseModal>
</template>
