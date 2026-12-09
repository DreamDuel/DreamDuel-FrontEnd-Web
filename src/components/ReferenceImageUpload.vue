<script setup lang="ts">
import { onBeforeUnmount, ref, useId, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { PhotoIcon, XMarkIcon } from '@heroicons/vue/24/solid';
import { MAX_REFERENCE_BYTES, REFERENCE_IMAGE_TYPES } from '@/config';

const file = defineModel<File | null>({ default: null });
const emit = defineEmits<{ invalid: [code: 'UNSUPPORTED_IMAGE' | 'FILE_TOO_LARGE'] }>();
defineProps<{ label: string }>();

const { t } = useI18n();
const inputId = useId();
const previewUrl = ref('');

// La vista previa usa un object URL, que se libera al cambiar de imagen
watch(
  file,
  (current) => {
    if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
    previewUrl.value = current ? URL.createObjectURL(current) : '';
  },
  { immediate: true }
);

onBeforeUnmount(() => {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value);
});

const onChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const selected = input.files?.[0];
  input.value = '';
  if (!selected) return;

  if (!(REFERENCE_IMAGE_TYPES as readonly string[]).includes(selected.type)) {
    emit('invalid', 'UNSUPPORTED_IMAGE');
    return;
  }
  if (selected.size > MAX_REFERENCE_BYTES) {
    emit('invalid', 'FILE_TOO_LARGE');
    return;
  }
  file.value = selected;
};
</script>

<template>
  <div class="mb-6 sm:mb-8">
    <label :for="inputId" class="block text-text-primary font-semibold mb-2 sm:mb-3 text-sm sm:text-base md:text-lg">
      {{ label }}
    </label>

    <div v-if="!previewUrl" class="relative">
      <input data-clarity-mask="True"
        :id="inputId"
        type="file"
        :accept="REFERENCE_IMAGE_TYPES.join(',')"
        class="peer sr-only"
        @change="onChange"
      />
      <label
        :for="inputId"
        class="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-white/20 rounded-xl bg-background-elevated hover:border-primary hover:bg-background-elevated/50 transition-all cursor-pointer group peer-focus-visible:border-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/60"
      >
        <PhotoIcon class="h-16 w-16 text-text-tertiary group-hover:text-primary transition-colors mb-3" aria-hidden="true" />
        <span class="text-text-primary font-medium mb-1">{{ t('imageGenerator.uploadClick') }}</span>
        <span class="text-text-secondary text-sm">{{ t('imageGenerator.maxSize') }}</span>
      </label>
    </div>

    <div v-else class="relative">
      <img data-clarity-mask="True" :src="previewUrl" :alt="t('imageGenerator.referencePreviewAlt')" class="w-full max-h-96 object-contain rounded-xl bg-background-elevated" />
      <button
        type="button"
        :aria-label="t('imageGenerator.removeImage')"
        class="absolute top-3 right-3 p-2 bg-error/90 hover:bg-error text-white rounded-lg transition-colors"
        @click="file = null"
      >
        <XMarkIcon class="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
