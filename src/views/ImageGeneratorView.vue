<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { QuestionMarkCircleIcon } from '@heroicons/vue/24/solid';
import ReferenceImageUpload from '@/components/ReferenceImageUpload.vue';
import PromptFields from '@/components/PromptFields.vue';
import SubscriptionPanel from '@/components/SubscriptionPanel.vue';
import GenerateButton from '@/components/GenerateButton.vue';
import GenerationProgress from '@/components/GenerationProgress.vue';
import ResultViewer from '@/components/ResultViewer.vue';
import GeneratorHelpModal from '@/components/GeneratorHelpModal.vue';
import ErrorDialog from '@/components/ErrorDialog.vue';
import { useBeforeUnload } from '@/composables/useBeforeUnload';
import { useImageGeneration } from '@/composables/useImageGeneration';
import { usePlans } from '@/composables/usePlans';
import { useSubscription } from '@/composables/useSubscription';
import { ApiError } from '@/services/api';
import { SUBSCRIPTION_STATE_ERRORS, generationErrorMessage } from '@/utils/generationErrors';

const { t, locale } = useI18n();
const route = useRoute();
const sub = useSubscription();
const { dailyLimit } = usePlans();

const generator = useImageGeneration({
  getSubscriptionCode: () => sub.code.value,
  onSuccess: (response) => {
    sub.applyUsage(response.usage);
    void sub.refresh();
  },
  onError: (error) => {
    if (SUBSCRIPTION_STATE_ERRORS.has(error.code)) void sub.refresh();
  }
});
const { prompt, negativePrompt, referenceFile, isGenerating, error, result } = generator;
generator.loadFromQuery(route.query);
useBeforeUnload(isGenerating);

const showHelp = ref(false);
const canGenerate = computed(
  () => sub.isActive.value && sub.hasQuota.value && generator.promptValid.value && !isGenerating.value
);
const errorContext = () => ({ t, locale: locale.value, usage: sub.usage.value, dailyLimit: dailyLimit.value });
const disabledHint = computed(() => {
  if (isGenerating.value || !sub.data.value) return undefined;
  if (!sub.isActive.value) return t('imageGenerator.needsActive');
  if (!sub.hasQuota.value) return generationErrorMessage(new ApiError(429, 'DAILY_LIMIT_REACHED', ''), errorContext());
  return undefined;
});
const errorMessage = computed(() => (error.value ? generationErrorMessage(error.value, errorContext()) : ''));
const retryLabel = computed(() => (error.value?.code === 'GENERATION_FAILED' ? t('imageGenerator.retry') : undefined));

const retry = () => {
  generator.clearError();
  void generator.generate();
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
        <SubscriptionPanel />

        <GenerateButton :disabled="!canGenerate" :generating="isGenerating" :hint="disabledHint" @generate="generator.generate()" />
        <GenerationProgress v-if="isGenerating" />

        <p class="mt-3 text-center text-xs sm:text-sm text-text-secondary">{{ t('imageGenerator.quotaNotice') }}</p>
        <ResultViewer :result="result" :generating="isGenerating" @closed="generator.reset()" />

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

    <ErrorDialog :open="!!error" :message="errorMessage" :action-label="retryLabel" @close="generator.clearError()" @action="retry" />
    <GeneratorHelpModal :open="showHelp" @close="showHelp = false" />
  </div>
</template>
