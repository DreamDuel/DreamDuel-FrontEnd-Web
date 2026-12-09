<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { Usage } from '@/services/types';
import { formatTime } from '@/utils/format';

const props = defineProps<{ usage: Usage }>();
const { t, locale } = useI18n();

const percent = computed(() => Math.min(100, Math.round((props.usage.used / Math.max(1, props.usage.limit)) * 100)));
const full = computed(() => props.usage.used >= props.usage.limit);
const resetTime = computed(() => formatTime(props.usage.resetsAt, locale.value));
</script>

<template>
  <div>
    <div class="flex items-center justify-between text-sm mb-1.5">
      <span class="text-text-primary font-semibold">{{ t('subscription.usageToday', { used: usage.used, limit: usage.limit }) }}</span>
      <span class="text-text-secondary text-xs">{{ t('subscription.resetsAt', { time: resetTime }) }}</span>
    </div>
    <div
      class="h-2.5 w-full rounded-full bg-background-deep border border-white/5 overflow-hidden"
      role="progressbar"
      :aria-valuenow="usage.used"
      aria-valuemin="0"
      :aria-valuemax="usage.limit"
      :aria-label="t('subscription.usageLabel')"
    >
      <div
        class="h-full rounded-full transition-all duration-500"
        :class="full ? 'bg-accent-crimson' : 'bg-gradient-to-r from-primary to-accent-teal'"
        :style="{ width: `${percent}%` }"
      ></div>
    </div>
  </div>
</template>
