<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { PhotoIcon, QuestionMarkCircleIcon } from '@heroicons/vue/24/solid';
import ReferenceImageUpload from '@/components/ReferenceImageUpload.vue';
import PromptFields from '@/components/PromptFields.vue';
import GenerationResultModal from '@/components/GenerationResultModal.vue';
import GeneratorHelpModal from '@/components/GeneratorHelpModal.vue';
import ErrorDialog from '@/components/ErrorDialog.vue';
import { useImageGeneration } from '@/composables/useImageGeneration';
import { errorMessageKey } from '@/services/errors';
import { downloadImage } from '@/services/generation';
import { readStorage, writeStorage } from '@/utils/storage';

const STORAGE_KEY = 'dreamduel_subscription_v1';

const { t } = useI18n();
const route = useRoute();

const readCode = () => {
  try {
    return (JSON.parse(readStorage(localStorage, STORAGE_KEY) ?? 'null')?.code as string) ?? '';
  } catch {
    return '';
  }
};
const subscriptionCode = ref(readCode());
watch(subscriptionCode, (code) =>
  writeStorage(localStorage, STORAGE_KEY, code.trim() ? JSON.stringify({ code: code.trim().toUpperCase() }) : null)
);

const generator = useImageGeneration({ getSubscriptionCode: () => subscriptionCode.value.trim().toUpperCase() || null });
const { prompt, negativePrompt, referenceFile, isGenerating, error, result } = generator;
generator.loadFromQuery(route.query);

const showHelp = ref(false);
const canGenerate = computed(() => generator.promptValid.value && !isGenerating.value && !!subscriptionCode.value.trim());
const errorMessage = computed(() => (error.value ? t(errorMessageKey(error.value)) : ''));
const retryLabel = computed(() => (error.value?.code === 'GENERATION_FAILED' ? t('imageGenerator.retry') : undefined));

const retry = () => {
  generator.clearError();
  generator.generate();
};
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-background-deep via-background-elevated to-background-deep flex items-center justify-center px-3 sm:px-4 py-12 sm:py-20">
    <div class="w-full max-w-3xl">
      <div class="text-center mb-6 sm:mb-12 flex flex-col items-center">
        <img src="/Logo.png" alt="" class="h-24 sm:h-32 w-auto mb-4 drop-shadow-xl animate-fade-in" />
        <h1 class="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-2 sm:mb-4">
          {{ t('imageGenerator.title') }}
        </h1>
        <p class="text-text-secondary text-sm sm:text-base md:text-xl mb-4 sm:mb-6">{{ t('imageGenerator.subtitle') }}</p>
      </div>

      <div class="bg-background-card border border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-8 shadow-2xl backdrop-blur-sm mb-6 sm:mb-8 relative mt-4">
        <ReferenceImageUpload v-model="referenceFile" :label="t('imageGenerator.step1')" @invalid="generator.setClientError" />
        <PromptFields v-model:prompt="prompt" v-model:negative="negativePrompt" :label="t('imageGenerator.step2')" />

        <div class="mb-6 sm:mb-8 p-4 bg-background-elevated rounded-xl border border-white/5">
          <label for="subscription-code" class="block text-text-primary font-semibold text-sm sm:text-base md:text-lg mb-2 sm:mb-3">
            {{ t('imageGenerator.codeLabel') }}
          </label>
          <input
            id="subscription-code"
            v-model="subscriptionCode"
            type="text"
            autocomplete="off"
            :placeholder="t('subscription.codePlaceholder')"
            class="w-full px-3 py-2 sm:px-4 sm:py-3 bg-background-deep border border-white/10 rounded-xl text-text-primary text-sm placeholder-text-tertiary focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none transition-all"
          />
        </div>

        <button
          type="button"
          :disabled="!canGenerate"
          :class="[
            'w-full py-5 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-3',
            !canGenerate
              ? 'bg-background-elevated text-text-secondary cursor-not-allowed'
              : 'bg-gradient-to-r from-primary to-accent-teal text-white hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 active:scale-95'
          ]"
          @click="generator.generate()"
        >
          <template v-if="isGenerating">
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

        <p class="mt-3 text-center text-xs sm:text-sm text-text-secondary">{{ t('imageGenerator.quotaNotice') }}</p>

        <div class="flex justify-center mt-3 mb-1">
          <button
            type="button"
            class="px-5 py-2 bg-gradient-to-r from-primary to-accent-teal hover:from-primary-light hover:to-primary text-white font-bold rounded-lg shadow-lg hover:shadow-primary/30 transition-all text-xs sm:text-sm flex items-center gap-1.5"
            @click="showHelp = true"
          >
            <QuestionMarkCircleIcon class="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            {{ t('imageGenerator.helpButton') }}
          </button>
        </div>
      </div>
    </div>

    <GenerationResultModal
      :open="!!result"
      :image-url="result?.imageUrl ?? ''"
      :prompt="result?.prompt ?? ''"
      @download="result && downloadImage(result.imageUrl)"
      @close="generator.reset()"
    />
    <ErrorDialog :open="!!error" :message="errorMessage" :action-label="retryLabel" @close="generator.clearError()" @action="retry" />
    <GeneratorHelpModal :open="showHelp" @close="showHelp = false" />
  </div>
</template>
