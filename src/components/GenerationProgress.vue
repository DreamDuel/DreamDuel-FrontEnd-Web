<script lang="ts">
/** Cada cuánto cambia el mensaje mientras se genera (puede tardar 1-3 min por el arranque en frío) */
export const PROGRESS_INTERVAL_MS = 12_000;
export const PROGRESS_MESSAGE_COUNT = 6;
</script>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const index = ref(0);
let timer: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  timer = setInterval(() => (index.value = (index.value + 1) % PROGRESS_MESSAGE_COUNT), PROGRESS_INTERVAL_MS);
});
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <p role="status" aria-live="polite" class="mt-3 text-center text-sm text-text-secondary" data-testid="generation-progress">
    {{ t(`imageGenerator.progress.m${index + 1}`) }}
  </p>
</template>
