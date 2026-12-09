<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { CheckIcon, ClipboardDocumentIcon } from '@heroicons/vue/24/outline';
import { useClipboard } from '@/composables/useClipboard';

const props = withDefaults(defineProps<{ text: string; label?: string; compact?: boolean }>(), {
  label: undefined,
  compact: false
});

const { t } = useI18n();
const { copied, failed, copy } = useClipboard();
</script>

<template>
  <button
    type="button"
    class="inline-flex items-center justify-center gap-1.5 rounded-lg border font-semibold transition-colors"
    :class="[
      compact ? 'p-2' : 'px-3 py-2 text-sm',
      copied ? 'border-accent-teal/50 bg-accent-teal/10 text-accent-teal' : 'border-white/10 bg-background-elevated text-text-secondary hover:text-text-primary hover:border-primary/50'
    ]"
    :aria-label="compact ? (props.label ?? t('common.copy')) : undefined"
    @click="copy(props.text)"
  >
    <CheckIcon v-if="copied" class="h-4 w-4" aria-hidden="true" />
    <ClipboardDocumentIcon v-else class="h-4 w-4" aria-hidden="true" />
    <span v-if="!compact">{{ copied ? t('common.copied') : (props.label ?? t('common.copy')) }}</span>
    <span class="sr-only" aria-live="polite">{{ copied ? t('common.copied') : failed ? t('common.copyFailed') : '' }}</span>
  </button>
</template>
