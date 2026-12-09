<script setup lang="ts">
import { computed, ref, useId } from 'vue';
import { useI18n } from 'vue-i18n';
import { CODE_LENGTH, isValidCode, normalizeCode } from '@/utils/subscriptionCode';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';

const props = defineProps<{ verify: (code: string) => Promise<void> }>();
const emit = defineEmits<{ verified: [] }>();

const { t } = useI18n();
const inputId = useId();
const code = ref('');
const busy = ref(false);
const errorKey = ref('');

const valid = computed(() => isValidCode(code.value));

const onInput = (event: Event) => {
  code.value = normalizeCode((event.target as HTMLInputElement).value);
  errorKey.value = '';
};

async function submit() {
  if (!valid.value) {
    errorKey.value = 'errors.INVALID_CODE';
    return;
  }
  busy.value = true;
  errorKey.value = '';
  try {
    await props.verify(code.value);
    emit('verified');
  } catch (err) {
    errorKey.value = errorMessageKey(err);
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="submit">
    <div>
      <label :for="inputId" class="block text-text-primary font-semibold mb-2">{{ t('subscribe.haveCodeLabel') }}</label>
      <input data-clarity-mask="True"
        :id="inputId"
        :value="code"
        type="text"
        inputmode="text"
        autocomplete="off"
        autocapitalize="characters"
        spellcheck="false"
        :maxlength="CODE_LENGTH + 4"
        :placeholder="t('subscription.codePlaceholder')"
        :aria-invalid="!!errorKey"
        :aria-describedby="errorKey ? `${inputId}-error` : `${inputId}-hint`"
        class="w-full px-4 py-3 bg-background-deep border border-white/10 rounded-xl text-text-primary font-mono text-lg tracking-wider placeholder-text-tertiary focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none transition-all"
        @input="onInput"
      />
      <p v-if="errorKey" :id="`${inputId}-error`" class="text-error text-sm mt-2" role="alert">{{ t(errorKey, ERROR_MESSAGE_PARAMS) }}</p>
      <p v-else :id="`${inputId}-hint`" class="text-text-secondary text-xs mt-2">{{ t('subscribe.haveCodeHint') }}</p>
    </div>
    <button
      type="submit"
      :disabled="busy"
      class="w-full py-3 rounded-xl font-bold transition-all bg-gradient-to-r from-primary to-accent-teal text-white hover:shadow-lg hover:shadow-primary/30 disabled:opacity-60 disabled:cursor-wait"
    >
      {{ busy ? t('subscribe.verifying') : t('subscribe.verify') }}
    </button>
  </form>
</template>
