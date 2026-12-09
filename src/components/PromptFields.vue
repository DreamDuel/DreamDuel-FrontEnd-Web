<script setup lang="ts">
import { useId } from 'vue';
import { useI18n } from 'vue-i18n';
import { PROMPT_MAX_LENGTH } from '@/config';

const prompt = defineModel<string>('prompt', { required: true });
const negativePrompt = defineModel<string>('negative', { required: true });
defineProps<{ label: string }>();

const { t } = useI18n();
const promptId = useId();
const negativeId = useId();

const fieldClass =
  'w-full px-3 py-2 sm:px-5 sm:py-4 bg-background-elevated border border-white/10 rounded-xl text-text-primary text-xs sm:text-sm placeholder-text-tertiary focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none transition-all resize-none';
const badgeClass =
  'ml-2 text-accent-crimson text-[10px] sm:text-xs font-bold bg-accent-crimson/10 border border-accent-crimson/30 px-1.5 py-0.5 rounded whitespace-nowrap';
</script>

<template>
  <fieldset class="mb-6 sm:mb-8">
    <legend class="block text-text-primary font-semibold mb-2 sm:mb-3 text-sm sm:text-base md:text-lg">
      {{ label }}
    </legend>

    <!-- PROMPT -->
    <div class="mb-3 sm:mb-4">
      <label :for="promptId" class="block text-text-secondary font-medium mb-2 text-xs sm:text-sm">
        {{ t('imageGenerator.promptLabel') }}
        <span class="text-accent-crimson" aria-hidden="true">{{ t('imageGenerator.promptRequired') }}</span>
        <span :class="badgeClass">{{ t('imageGenerator.promptWarning') }}</span>
      </label>
      <textarea data-clarity-mask="True"
        :id="promptId"
        v-model="prompt"
        :placeholder="t('imageGenerator.promptPlaceholder')"
        :maxlength="PROMPT_MAX_LENGTH"
        :aria-describedby="`${promptId}-tip ${promptId}-count`"
        required
        rows="3"
        :class="fieldClass"
      ></textarea>
      <div class="flex justify-between gap-3 mt-1 sm:mt-2">
        <p :id="`${promptId}-tip`" class="text-text-secondary text-xs">{{ t('imageGenerator.promptTip') }}</p>
        <p
          :id="`${promptId}-count`"
          class="text-xs tabular-nums shrink-0"
          :class="prompt.length >= PROMPT_MAX_LENGTH ? 'text-accent-crimson' : 'text-text-secondary'"
          aria-live="polite"
        >
          {{ t('imageGenerator.charCount', { count: prompt.length, max: PROMPT_MAX_LENGTH }) }}
        </p>
      </div>
    </div>

    <!-- NEGATIVE PROMPT -->
    <div>
      <label :for="negativeId" class="block text-text-secondary font-medium mb-2 text-xs sm:text-sm">
        {{ t('imageGenerator.negativePromptLabel') }}
        <span :class="badgeClass">{{ t('imageGenerator.negativePromptWarning') }}</span>
      </label>
      <textarea data-clarity-mask="True"
        :id="negativeId"
        v-model="negativePrompt"
        :placeholder="t('imageGenerator.negativePromptPlaceholder')"
        :maxlength="PROMPT_MAX_LENGTH"
        :aria-describedby="`${negativeId}-tip`"
        rows="2"
        :class="fieldClass"
      ></textarea>
      <p :id="`${negativeId}-tip`" class="text-text-secondary text-xs mt-1 sm:mt-2">
        {{ t('imageGenerator.negativePromptTip') }}
      </p>
    </div>
  </fieldset>
</template>
