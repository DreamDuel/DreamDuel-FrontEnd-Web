<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { XMarkIcon } from '@heroicons/vue/24/solid';
import BaseModal from './BaseModal.vue';
import { usePlans } from '@/composables/usePlans';

defineProps<{ open: boolean }>();
const emit = defineEmits<{ close: [] }>();
const { t } = useI18n();
const { dailyLimit, subscriptionDays } = usePlans();

const STEPS = 6;
// Valores por defecto del backend, solo por si /api/plans todavía no respondió
const params = computed(() => ({ limit: dailyLimit.value ?? 20, days: subscriptionDays.value ?? 30 }));
</script>

<template>
  <BaseModal
    :open="open"
    panel-class="bg-gradient-to-br from-background-card to-background-deep rounded-2xl p-6 max-w-md w-full border border-primary/20 shadow-2xl max-h-[90vh] overflow-y-auto"
    @close="emit('close')"
  >
    <template #default="{ titleId }">
      <button
        type="button"
        :aria-label="t('common.close')"
        class="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition"
        @click="emit('close')"
      >
        <XMarkIcon class="w-5 h-5 text-white" aria-hidden="true" />
      </button>
      <h2 :id="titleId" class="text-xl font-bold bg-gradient-to-r from-primary to-accent-teal text-transparent bg-clip-text mb-6 pr-10">
        {{ t('imageGenerator.helpModalTitle') }}
      </h2>
      <ol class="space-y-4 text-text-secondary text-sm">
        <li v-for="n in STEPS" :key="n">{{ t(`imageGenerator.helpStep${n}`, params) }}</li>
      </ol>
      <button
        type="button"
        data-autofocus
        class="mt-8 w-full py-3 bg-primary-dark hover:bg-primary-dark/80 text-white font-bold rounded-xl transition-colors"
        @click="emit('close')"
      >
        <span aria-hidden="true">✓ </span>{{ t('imageGenerator.helpModalClose') }}
      </button>
    </template>
  </BaseModal>
</template>
