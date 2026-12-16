<script setup lang="ts">
import { computed, ref, useId } from 'vue';
import { useI18n } from 'vue-i18n';
import { ERROR_MESSAGE_PARAMS } from '@/services/errors';
import PlanPicker from './PlanPicker.vue';
import type { Plan, PlanId } from '@/services/types';

const selected = defineModel<PlanId>('plan', { required: true });
const contact = defineModel<string>('contact', { required: true });
const props = defineProps<{
  plans: Plan[];
  dailyLimit: number | null;
  subscriptionDays: number | null;
  busy: boolean;
  errorKey: string;
}>();
const emit = defineEmits<{ submit: [] }>();

const { t } = useI18n();
const emailId = useId();
const touched = ref(false);

/** Igual que EMAIL_PATTERN del backend */
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const emailInvalid = computed(() => !!contact.value.trim() && !EMAIL_PATTERN.test(contact.value.trim()));

const submit = () => {
  touched.value = true;
  if (emailInvalid.value || props.busy) return;
  emit('submit');
};
</script>

<template>
  <form class="space-y-6" novalidate @submit.prevent="submit">
    <PlanPicker v-model="selected" :plans="plans" :daily-limit="dailyLimit" :subscription-days="subscriptionDays" />

    <div>
      <label :for="emailId" class="block text-text-primary font-semibold mb-1">
        {{ t('subscribe.emailLabel') }} <span class="text-text-secondary font-normal text-sm">({{ t('common.optional') }})</span>
      </label>
      <p :id="`${emailId}-hint`" class="text-text-secondary text-xs mb-2">{{ t('subscribe.emailHint') }}</p>
      <input data-clarity-mask="True"
        :id="emailId"
        v-model="contact"
        type="email"
        autocomplete="email"
        maxlength="254"
        :placeholder="t('subscribe.emailPlaceholder')"
        :aria-invalid="touched && emailInvalid"
        :aria-describedby="touched && emailInvalid ? `${emailId}-error` : `${emailId}-hint`"
        class="w-full px-4 py-3 bg-background-deep border border-white/10 rounded-xl text-text-primary placeholder-text-tertiary focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none transition-all"
      />
      <p v-if="touched && emailInvalid" :id="`${emailId}-error`" class="text-error text-sm mt-2" role="alert">
        {{ t('subscribe.emailInvalid') }}
      </p>
    </div>

    <p v-if="errorKey" class="text-error text-sm" role="alert">{{ t(errorKey, ERROR_MESSAGE_PARAMS) }}</p>

    <button
      type="submit"
      :disabled="busy || plans.length === 0"
      class="w-full py-4 rounded-xl font-bold text-lg transition-all bg-gradient-to-r from-primary to-accent-crimson text-white hover:shadow-2xl hover:shadow-primary/40 hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
    >
      {{ busy ? t('subscribe.creating') : t('subscribe.getCode') }}
    </button>
  </form>
</template>
