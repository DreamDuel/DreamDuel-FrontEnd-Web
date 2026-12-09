<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { ClockIcon } from '@heroicons/vue/24/outline';
import GenerationResultModal from './GenerationResultModal.vue';
import ConfirmDialog from './ConfirmDialog.vue';
import { downloadImage } from '@/services/generation';
import { loadLastResult, saveLastResult, type StoredResult } from '@/utils/lastResultStore';

/**
 * Muestra el resultado recién generado (pide confirmación si se cierra sin descargarlo)
 * y la última imagen guardada en este navegador ("Ver mi última imagen").
 */
const props = defineProps<{ result: StoredResult | null; generating: boolean }>();
const emit = defineEmits<{ closed: [] }>();
const { t } = useI18n();

const hasLast = ref(false);
const lastShown = shallowRef<StoredResult | null>(null);
const downloaded = ref(false);
const confirmClose = ref(false);

const shown = computed(() => props.result ?? lastShown.value);

onMounted(async () => {
  hasLast.value = !!(await loadLastResult());
});

watch(
  () => props.result,
  (result) => {
    if (!result) return;
    downloaded.value = false;
    hasLast.value = true;
    void saveLastResult(result);
  }
);

async function showLast() {
  lastShown.value = await loadLastResult();
  hasLast.value = !!lastShown.value;
}

function download() {
  if (!shown.value) return;
  downloadImage(shown.value.imageUrl);
  if (props.result) downloaded.value = true;
}

function requestClose() {
  if (props.result && !downloaded.value) confirmClose.value = true;
  else close();
}

function close() {
  confirmClose.value = false;
  if (props.result) emit('closed');
  else lastShown.value = null;
}
</script>

<template>
  <div v-if="hasLast && !result && !generating" class="flex justify-center mt-2">
    <button
      type="button"
      class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/10 text-text-secondary hover:text-text-primary hover:border-primary/50 text-xs sm:text-sm font-semibold transition-colors"
      data-testid="show-last-result"
      @click="showLast"
    >
      <ClockIcon class="h-4 w-4" aria-hidden="true" />
      {{ t('imageGenerator.lastResult.button') }}
    </button>
  </div>

  <GenerationResultModal :open="!!shown" :image-url="shown?.imageUrl ?? ''" :prompt="shown?.prompt ?? ''" @download="download" @close="requestClose" />
  <ConfirmDialog
    :open="confirmClose"
    :title="t('imageGenerator.closeConfirm.title')"
    :message="t('imageGenerator.closeConfirm.text')"
    :confirm-label="t('imageGenerator.closeConfirm.confirm')"
    :cancel-label="t('imageGenerator.closeConfirm.cancel')"
    danger
    @cancel="confirmClose = false"
    @confirm="close"
  />
</template>
