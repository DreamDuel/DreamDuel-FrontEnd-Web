<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from 'vue';
import { useI18n } from 'vue-i18n';
import { useAdminSession } from '@/composables/useAdminSession';
import { getStats } from '@/services/admin';
import { ApiError } from '@/services/api';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';
import type { AdminStats } from '@/services/types';
import { formatUsd } from '@/utils/format';

const { t, locale } = useI18n();
const session = useAdminSession();
const stats = shallowRef<AdminStats | null>(null);
const loading = ref(false);
const error = shallowRef<ApiError | null>(null);

async function load() {
  loading.value = true;
  try {
    stats.value = await session.run(getStats);
    error.value = null;
  } catch (err) {
    error.value = err instanceof ApiError ? err : new ApiError(0, 'UNKNOWN', String(err));
  } finally {
    loading.value = false;
  }
}

onMounted(load);

const cards = computed(() => {
  const s = stats.value;
  if (!s) return [];
  const month = s.revenueByMonth[s.revenueByMonth.length - 1];
  const today = s.imagesByDay[s.imagesByDay.length - 1];
  return [
    { key: 'activePE', label: t('admin.stats.active', { plan: t('subscription.planNames.PE') }), value: String(s.activeByPlan.PE ?? 0) },
    { key: 'activeINTL', label: t('admin.stats.active', { plan: t('subscription.planNames.INTL') }), value: String(s.activeByPlan.INTL ?? 0) },
    { key: 'revenue', label: t('admin.stats.revenueMonth'), value: formatUsd(month?.amountUsd ?? 0) },
    { key: 'images', label: t('admin.stats.imagesToday'), value: String(today?.images ?? 0) },
    { key: 'pending', label: t('admin.stats.pending'), value: String(s.pendingPayments) },
    { key: 'expiring', label: t('admin.stats.expiring'), value: String(s.expiringSoon.length) }
  ];
});

/** Ingresos e imágenes por día, del más reciente al más antiguo */
const days = computed(() => {
  const s = stats.value;
  if (!s) return [];
  const images = new Map(s.imagesByDay.map((d) => [d.day, d.images]));
  return [...s.revenueByDay].reverse().map((d) => ({ day: d.day, amountUsd: d.amountUsd, images: images.get(d.day) ?? 0 }));
});

/** "2026-12-08" -> fecha corta sin desfase por zona horaria */
const formatDay = (day: string) => new Date(`${day}T12:00:00`).toLocaleDateString(locale.value, { day: 'numeric', month: 'short' });
</script>

<template>
  <section :aria-label="t('admin.tabs.stats')">
    <p v-if="error" class="text-error text-sm mb-4" role="alert">{{ t(errorMessageKey(error), ERROR_MESSAGE_PARAMS) }}</p>
    <p v-if="loading && !stats" class="text-text-secondary" role="status">{{ t('common.loading') }}</p>

    <template v-if="stats">
      <dl class="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <div v-for="card in cards" :key="card.key" class="rounded-xl border border-white/10 bg-background-card p-4">
          <dt class="text-text-secondary text-xs sm:text-sm">{{ card.label }}</dt>
          <dd class="text-2xl sm:text-3xl font-bold text-text-primary mt-1">{{ card.value }}</dd>
        </div>
      </dl>

      <div v-if="stats.expiringSoon.length" class="mb-6">
        <h3 class="text-text-primary font-semibold mb-2">{{ t('admin.stats.expiringList') }}</h3>
        <ul class="text-sm text-text-secondary space-y-1">
          <li v-for="e in stats.expiringSoon" :key="e.code">
            <span class="font-mono text-text-primary">{{ e.code }}</span> · {{ new Date(e.periodEnd).toLocaleDateString(locale) }}<template v-if="e.contact"> · {{ e.contact }}</template>
          </li>
        </ul>
      </div>

      <div class="overflow-x-auto rounded-xl border border-white/10">
        <table class="w-full text-sm">
          <caption class="sr-only">{{ t('admin.stats.byDay') }}</caption>
          <thead class="bg-background-elevated text-text-secondary text-left">
            <tr>
              <th scope="col" class="px-4 py-2">{{ t('admin.stats.day') }}</th>
              <th scope="col" class="px-4 py-2 text-right">{{ t('admin.stats.revenue') }}</th>
              <th scope="col" class="px-4 py-2 text-right">{{ t('admin.stats.images') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="d in days" :key="d.day" class="border-t border-white/5">
              <th scope="row" class="px-4 py-2 font-normal text-left text-text-secondary">{{ formatDay(d.day) }}</th>
              <td class="px-4 py-2 text-right tabular-nums text-text-primary">{{ d.amountUsd }}</td>
              <td class="px-4 py-2 text-right tabular-nums text-text-primary">{{ d.images }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </section>
</template>
