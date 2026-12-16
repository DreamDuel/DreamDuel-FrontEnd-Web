<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { PaymentStatus, SubscriptionStatus } from '@/services/types';

const props = defineProps<{ status: SubscriptionStatus | PaymentStatus }>();
const { t } = useI18n();

const STYLES: Record<string, string> = {
  active: 'bg-accent-teal/15 text-accent-teal border-accent-teal/40',
  approved: 'bg-accent-teal/15 text-accent-teal border-accent-teal/40',
  pending: 'bg-warning/15 text-warning border-warning/40',
  expired: 'bg-accent-crimson/15 text-accent-crimson border-accent-crimson/40',
  rejected: 'bg-error/15 text-error border-error/40',
  cancelled: 'bg-white/5 text-text-secondary border-white/20'
};

const classes = computed(() => STYLES[props.status] ?? STYLES.cancelled);
</script>

<template>
  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold uppercase tracking-wide" :class="classes">
    <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true"></span>
    {{ t(`subscription.status.${props.status}`) }}
  </span>
</template>
