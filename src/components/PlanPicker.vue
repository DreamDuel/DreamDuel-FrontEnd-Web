<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { CheckCircleIcon } from '@heroicons/vue/24/solid';
import type { Plan, PlanId } from '@/services/types';

const selected = defineModel<PlanId>({ required: true });
defineProps<{ plans: Plan[]; dailyLimit: number | null; subscriptionDays: number | null }>();

const { t } = useI18n();
</script>

<template>
  <fieldset>
    <legend class="sr-only">{{ t('subscribe.choosePlan') }}</legend>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      <label
        v-for="plan in plans"
        :key="plan.id"
        class="relative block cursor-pointer rounded-2xl border-2 p-5 transition-all focus-within:ring-2 focus-within:ring-primary/60"
        :class="selected === plan.id ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20' : 'border-white/10 bg-background-elevated hover:border-primary/40'"
        :data-plan="plan.id"
      >
        <input data-clarity-mask="True" v-model="selected" type="radio" name="plan" :value="plan.id" class="sr-only" />
        <CheckCircleIcon v-if="selected === plan.id" class="absolute top-4 right-4 h-6 w-6 text-primary" aria-hidden="true" />
        <p class="text-text-secondary text-sm font-semibold uppercase tracking-wide">{{ t(`subscription.planNames.${plan.id}`) }}</p>
        <p class="mt-2 flex items-baseline gap-1">
          <span class="text-4xl font-bold text-text-primary">{{ plan.display }}</span>
          <span class="text-text-secondary">{{ t('subscription.perMonth') }}</span>
        </p>
        <p v-if="plan.id === 'PE'" class="text-text-secondary text-xs mt-1">{{ t('subscribe.chargedAs', { amount: plan.priceUsd }) }}</p>
        <ul class="mt-4 space-y-1.5 text-sm text-text-secondary">
          <li v-if="dailyLimit">✓ {{ t('subscription.dailyImages', { limit: dailyLimit }) }}</li>
          <li v-if="subscriptionDays">✓ {{ t('subscription.periodDays', { days: subscriptionDays }) }}</li>
          <li>✓ {{ t('subscribe.paypalManual') }}</li>
        </ul>
      </label>
    </div>
  </fieldset>
</template>
