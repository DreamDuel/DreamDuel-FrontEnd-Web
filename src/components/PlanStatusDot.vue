<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { SubscriptionStatus } from '@/services/types';

const props = defineProps<{ status: SubscriptionStatus | null }>();
const { t } = useI18n();

const COLORS: Record<SubscriptionStatus, string> = {
  active: 'bg-accent-teal',
  pending: 'bg-warning animate-pulse',
  expired: 'bg-accent-crimson',
  rejected: 'bg-error',
  cancelled: 'bg-text-tertiary'
};

const color = computed(() => (props.status ? COLORS[props.status] : ''));
</script>

<template>
  <span v-if="status" class="inline-flex" data-testid="plan-status-dot">
    <span class="h-2.5 w-2.5 rounded-full ring-2 ring-background-elevated" :class="color" aria-hidden="true"></span>
    <span class="sr-only">({{ t(`subscription.status.${status}`) }})</span>
  </span>
</template>
