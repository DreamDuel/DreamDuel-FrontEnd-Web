<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from 'vue';
import { useI18n } from 'vue-i18n';
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline';
import ConfirmDialog from '../ConfirmDialog.vue';
import StatusBadge from '../StatusBadge.vue';
import { useAdminSubscriptions } from '@/composables/useAdminSubscriptions';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';
import type { AdminSubscription } from '@/services/types';
import { formatDate } from '@/utils/format';

type Action = 'extend' | 'cancel' | 'reset';

const emit = defineEmits<{ notice: [message: string] }>();
const { t, locale } = useI18n();
const subs = useAdminSubscriptions();

const STATUSES = ['pending', 'active', 'expired', 'rejected', 'cancelled'] as const;
const pending = shallowRef<{ action: Action; sub: AdminSubscription } | null>(null);
const days = ref(30);
const busy = ref(false);
const actionError = ref('');
const daysValid = computed(() => Number.isInteger(days.value) && days.value >= 1 && days.value <= 365);

onMounted(() => void subs.search());

function open(action: Action, sub: AdminSubscription) {
  pending.value = { action, sub };
  days.value = 30;
  actionError.value = '';
}

async function confirm() {
  if (!pending.value || busy.value) return;
  const { action, sub } = pending.value;
  if (action === 'extend' && !daysValid.value) return;
  busy.value = true;
  try {
    if (action === 'extend') {
      await subs.extend(sub.code, days.value);
      emit('notice', t('admin.subs.extended', { code: sub.code, days: days.value }));
    } else if (action === 'cancel') {
      await subs.cancel(sub.code);
      emit('notice', t('admin.subs.cancelled', { code: sub.code }));
    } else {
      const removed = await subs.reset(sub.code);
      emit('notice', t('admin.subs.reset', { code: sub.code, n: removed }));
    }
    pending.value = null;
  } catch (err) {
    actionError.value = errorMessageKey(err);
  } finally {
    busy.value = false;
  }
}

const inputClass = 'px-3 py-2.5 bg-background-deep border border-white/10 rounded-xl text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none';
const btn = 'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors';
</script>

<template>
  <section :aria-label="t('admin.tabs.subscriptions')">
    <form class="flex flex-col sm:flex-row gap-2 mb-4" role="search" @submit.prevent="subs.search()">
      <label for="admin-q" class="sr-only">{{ t('admin.subs.searchLabel') }}</label>
      <input data-clarity-mask="True" id="admin-q" v-model="subs.query.value" type="search" :placeholder="t('admin.subs.searchLabel')" :class="inputClass" class="flex-1" maxlength="254" />
      <label for="admin-status" class="sr-only">{{ t('admin.subs.statusLabel') }}</label>
      <select id="admin-status" v-model="subs.status.value" :class="inputClass" @change="subs.search()">
        <option value="">{{ t('admin.subs.allStatuses') }}</option>
        <option v-for="s in STATUSES" :key="s" :value="s">{{ t(`subscription.status.${s}`) }}</option>
      </select>
      <button type="submit" class="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-dark text-white font-semibold">
        <MagnifyingGlassIcon class="h-4 w-4" aria-hidden="true" />{{ t('admin.subs.search') }}
      </button>
    </form>

    <p v-if="subs.error.value" class="text-error text-sm mb-3" role="alert">{{ t(errorMessageKey(subs.error.value), ERROR_MESSAGE_PARAMS) }}</p>
    <p class="text-text-secondary text-sm mb-3" role="status">{{ t('admin.subs.count', { n: subs.total.value }) }}</p>

    <ul class="space-y-3">
      <li v-for="s in subs.items.value" :key="s.id" class="rounded-xl border border-white/10 bg-background-card p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono font-bold text-text-primary">{{ s.code }}</span>
          <StatusBadge :status="s.status" />
        </div>
        <p class="text-sm text-text-secondary mt-1">
          {{ t(`subscription.planNames.${s.plan}`) }}
          <template v-if="s.periodEnd"> · {{ t('admin.subs.until', { date: formatDate(s.periodEnd, locale) }) }}</template>
          <template v-if="s.contact"> · <span class="break-all">{{ s.contact }}</span></template>
        </p>
        <p v-if="s.adminNote" class="text-xs text-text-secondary mt-1 whitespace-pre-line">{{ s.adminNote }}</p>
        <div class="mt-3 flex flex-wrap gap-2">
          <button type="button" :class="[btn, 'border-accent-teal/40 text-accent-teal']" @click="open('extend', s)">{{ t('admin.subs.extend') }}</button>
          <button type="button" :class="[btn, 'border-white/20 text-text-secondary']" @click="open('reset', s)">{{ t('admin.subs.resetDevices') }}</button>
          <button v-if="s.status !== 'cancelled'" type="button" :class="[btn, 'border-error/40 text-error']" @click="open('cancel', s)">{{ t('admin.subs.cancel') }}</button>
        </div>
      </li>
    </ul>

    <div v-if="subs.items.value.length < subs.total.value" class="text-center mt-4">
      <button type="button" class="px-4 py-2 rounded-lg border border-white/10 text-text-secondary" :disabled="subs.loading.value" @click="subs.loadMore()">{{ t('admin.loadMore') }}</button>
    </div>

    <ConfirmDialog
      :open="!!pending"
      :title="pending ? t(`admin.subs.confirm.${pending.action}.title`) : ''"
      :message="pending ? t(`admin.subs.confirm.${pending.action}.text`, { code: pending.sub.code }) : ''"
      :confirm-label="pending ? t(`admin.subs.confirm.${pending.action}.action`) : ''"
      :danger="pending?.action === 'cancel'"
      :busy="busy"
      @cancel="pending = null"
      @confirm="confirm"
    >
      <div v-if="pending?.action === 'extend'" class="mb-5">
        <label for="extend-days" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.daysLabel') }}</label>
        <input data-clarity-mask="True" id="extend-days" v-model.number="days" type="number" min="1" max="365" :class="inputClass" class="w-full" :aria-invalid="!daysValid" />
        <p v-if="!daysValid" class="text-error text-xs mt-1">{{ t('admin.daysInvalid') }}</p>
      </div>
      <p v-if="actionError" class="text-error text-sm mb-4" role="alert">{{ t(actionError, ERROR_MESSAGE_PARAMS) }}</p>
    </ConfirmDialog>
  </section>
</template>
