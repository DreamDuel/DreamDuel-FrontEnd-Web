<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { usePlans } from '@/composables/usePlans';

const { t } = useI18n();
const { plans, dailyLimit, subscriptionDays, loading } = usePlans();
</script>

<template>
  <section class="relative w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16" aria-labelledby="plans-heading">
    <h2 id="plans-heading" class="text-2xl sm:text-4xl font-bold text-center text-text-primary mb-3">{{ t('home.plans.title') }}</h2>
    <p class="text-center text-text-secondary mb-8 max-w-2xl mx-auto">
      {{ dailyLimit ? t('home.plans.subtitle', { limit: dailyLimit }) : t('home.plans.subtitleNoLimit') }}
    </p>

    <div v-if="plans.length" class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
      <article
        v-for="plan in plans"
        :key="plan.id"
        class="flex flex-col rounded-2xl border border-white/10 bg-background-card p-6 shadow-xl hover:border-primary/40 transition-colors"
        :data-plan="plan.id"
      >
        <h3 class="text-text-secondary text-sm font-semibold uppercase tracking-wide">{{ t(`subscription.planNames.${plan.id}`) }}</h3>
        <p class="mt-2 flex items-baseline gap-1">
          <span class="text-4xl sm:text-5xl font-bold text-text-primary">{{ plan.display }}</span>
          <span class="text-text-secondary">{{ t('subscription.perMonth') }}</span>
        </p>
        <ul class="mt-4 mb-6 space-y-1.5 text-sm text-text-secondary flex-1">
          <li v-if="dailyLimit">✓ {{ t('subscription.dailyImages', { limit: dailyLimit }) }}</li>
          <li v-if="subscriptionDays">✓ {{ t('subscription.periodDays', { days: subscriptionDays }) }}</li>
          <li>✓ {{ t('home.plans.failedFree') }}</li>
          <li>✓ {{ t('home.plans.noAutoRenew') }}</li>
        </ul>
        <router-link
          :to="{ name: 'subscribe', query: { plan: plan.id } }"
          class="text-center px-5 py-3 rounded-xl bg-gradient-to-r from-primary to-accent-crimson text-white font-bold hover:shadow-lg hover:shadow-primary/40 transition-all"
        >
          {{ t('home.plans.cta') }}
        </router-link>
      </article>
    </div>
    <p v-else-if="loading" class="text-center text-text-secondary" role="status">{{ t('common.loading') }}</p>
    <div v-else class="text-center">
      <router-link :to="{ name: 'subscribe' }" class="text-primary-light underline underline-offset-4">{{ t('home.plans.cta') }}</router-link>
    </div>
  </section>
</template>
