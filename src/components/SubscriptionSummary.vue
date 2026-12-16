<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline';
import CopyButton from './CopyButton.vue';
import StatusBadge from './StatusBadge.vue';
import UsageBar from './UsageBar.vue';
import type { SubscriptionState } from '@/services/types';
import { formatDate } from '@/utils/format';
import { maskCode } from '@/utils/subscriptionCode';

const props = defineProps<{ subscription: SubscriptionState }>();
const { t, locale } = useI18n();

const revealed = ref(false);
const shownCode = computed(() => (revealed.value ? props.subscription.code : maskCode(props.subscription.code)));
const periodEnd = computed(() => (props.subscription.periodEnd ? formatDate(props.subscription.periodEnd, locale.value) : ''));
</script>

<template>
  <section class="bg-background-card border border-white/10 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5" :aria-label="t('account.summary')">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p class="text-text-secondary text-sm mb-1">{{ t('account.codeLabel') }}</p>
        <p class="font-mono text-2xl sm:text-3xl font-bold tracking-wider text-text-primary" data-clarity-mask="True" data-testid="account-code">{{ shownCode }}</p>
      </div>
      <StatusBadge :status="subscription.status" />
    </div>

    <div class="flex flex-wrap gap-2">
      <button
        type="button"
        class="inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border border-white/10 bg-background-elevated text-text-secondary hover:text-text-primary hover:border-primary/50 font-semibold transition-colors"
        :aria-pressed="revealed"
        @click="revealed = !revealed"
      >
        <EyeSlashIcon v-if="revealed" class="h-4 w-4" aria-hidden="true" />
        <EyeIcon v-else class="h-4 w-4" aria-hidden="true" />
        {{ revealed ? t('account.hideCode') : t('account.showCode') }}
      </button>
      <CopyButton :text="subscription.code" />
    </div>

    <dl class="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
      <div>
        <dt class="text-text-secondary">{{ t('account.plan') }}</dt>
        <dd class="text-text-primary font-semibold">{{ t(`subscription.planNames.${subscription.plan}`) }}</dd>
      </div>
      <div v-if="periodEnd">
        <dt class="text-text-secondary">{{ subscription.status === 'active' ? t('account.expiresOn') : t('account.expiredOn') }}</dt>
        <dd class="text-text-primary font-semibold">{{ periodEnd }}</dd>
      </div>
      <div v-if="subscription.status === 'active'">
        <dt class="text-text-secondary">{{ t('account.daysLeft') }}</dt>
        <dd class="text-text-primary font-semibold">{{ t('subscription.daysLeft', { days: subscription.daysLeft }) }}</dd>
      </div>
    </dl>

    <UsageBar v-if="subscription.status === 'active'" :usage="subscription.usage" />
  </section>
</template>
