<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { ClockIcon, SparklesIcon } from '@heroicons/vue/24/outline';
import StatusBadge from './StatusBadge.vue';
import UsageBar from './UsageBar.vue';
import { usePlans } from '@/composables/usePlans';
import { useSubscription } from '@/composables/useSubscription';

const { t } = useI18n();
const sub = useSubscription();
const { cheapest } = usePlans();

const subscribeLabel = computed(() =>
  cheapest.value ? t('subscription.panel.subscribeFrom', { price: cheapest.value.display }) : t('subscription.panel.subscribe')
);

const buttonClass =
  'inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-primary to-accent-crimson hover:from-primary-light hover:to-accent-crimson/80 text-white text-xs sm:text-sm font-bold rounded-lg shadow-lg hover:shadow-primary/30 transition-all hover:scale-105 active:scale-95';
const linkClass = 'text-primary-light hover:text-primary text-sm font-semibold underline underline-offset-4';
</script>

<template>
  <section class="mb-6 sm:mb-8 p-4 bg-background-elevated rounded-xl border border-white/5" :aria-label="t('subscription.panel.title')" data-testid="subscription-panel">
    <!-- Sin código -->
    <div v-if="!sub.hasCode.value" class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" data-state="none">
      <div>
        <p class="text-text-primary font-semibold text-sm sm:text-base md:text-lg">{{ t('subscription.panel.title') }}</p>
        <p class="text-text-secondary text-sm">{{ t('subscription.panel.noCodeText') }}</p>
      </div>
      <div class="flex flex-col items-start sm:items-end gap-2">
        <RouterLink :to="{ name: 'subscribe' }" :class="buttonClass">{{ subscribeLabel }}</RouterLink>
        <RouterLink :to="{ name: 'subscribe', query: { tab: 'code' } }" :class="linkClass">{{ t('subscription.panel.haveCode') }}</RouterLink>
      </div>
    </div>

    <!-- Cargando -->
    <p v-else-if="!sub.data.value" class="text-text-secondary text-sm" role="status" data-state="loading">
      {{ sub.error.value ? t('subscription.panel.loadError') : t('common.loading') }}
    </p>

    <!-- Pago en verificación -->
    <div v-else-if="sub.status.value === 'pending'" class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" data-state="pending">
      <div class="flex items-start gap-3">
        <ClockIcon class="h-6 w-6 text-warning flex-shrink-0" aria-hidden="true" />
        <div>
          <p class="text-text-primary font-semibold">{{ t('subscription.panel.pendingTitle') }}</p>
          <p class="text-text-secondary text-sm">{{ t('subscription.panel.pendingText') }}</p>
        </div>
      </div>
      <RouterLink :to="{ name: 'account' }" :class="linkClass">{{ t('subscription.panel.paymentLink') }}</RouterLink>
    </div>

    <!-- Activa -->
    <div v-else-if="sub.status.value === 'active'" class="space-y-3" data-state="active">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="flex items-center gap-2 text-text-primary font-semibold">
          <SparklesIcon class="h-5 w-5 text-accent-teal" aria-hidden="true" />
          {{ t('subscription.panel.activeTitle', { plan: t(`subscription.planNames.${sub.plan.value}`) }) }}
        </p>
        <span class="text-text-secondary text-sm">{{ t('subscription.daysLeft', { days: sub.daysLeft.value }) }}</span>
      </div>
      <UsageBar v-if="sub.usage.value" :usage="sub.usage.value" />
    </div>

    <!-- Vencida, rechazada o cancelada -->
    <div v-else class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" data-state="inactive">
      <div class="flex items-center gap-3">
        <StatusBadge v-if="sub.status.value" :status="sub.status.value" />
        <p class="text-text-secondary text-sm">{{ t(`account.statusText.${sub.status.value}`) }}</p>
      </div>
      <RouterLink :to="{ name: 'account' }" :class="buttonClass">
        {{ sub.status.value === 'expired' ? t('account.renew') : t('subscription.panel.manage') }}
      </RouterLink>
    </div>
  </section>
</template>
