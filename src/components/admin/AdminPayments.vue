<script setup lang="ts">
import { ref, shallowRef } from 'vue';
import { useI18n } from 'vue-i18n';
import { ArrowPathIcon } from '@heroicons/vue/24/outline';
import ApprovePaymentDialog from './ApprovePaymentDialog.vue';
import ConfirmDialog from '../ConfirmDialog.vue';
import type { useAdminPayments } from '@/composables/useAdminPayments';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';
import type { AdminPayment } from '@/services/types';
import { formatUsd } from '@/utils/format';

const props = defineProps<{ payments: ReturnType<typeof useAdminPayments> }>();
const emit = defineEmits<{ notice: [message: string] }>();
const { t } = useI18n();

const approving = shallowRef<AdminPayment | null>(null);
const rejecting = shallowRef<AdminPayment | null>(null);
const rejectNote = ref('');
const rejectBusy = ref(false);
const actionError = ref('');

function age(minutes: number): string {
  if (minutes < 60) return t('admin.age.minutes', { m: minutes });
  if (minutes < 1440) return t('admin.age.hours', { h: Math.floor(minutes / 60), m: minutes % 60 });
  return t('admin.age.days', { d: Math.floor(minutes / 1440), h: Math.floor((minutes % 1440) / 60) });
}

function onApproved() {
  emit('notice', t('admin.approve.done', { code: approving.value?.code ?? '' }));
  approving.value = null;
}

async function confirmReject() {
  if (!rejecting.value) return;
  rejectBusy.value = true;
  actionError.value = '';
  try {
    await props.payments.reject(rejecting.value.id, rejectNote.value);
    emit('notice', t('admin.reject.done', { code: rejecting.value.code }));
  } catch (err) {
    actionError.value = errorMessageKey(err);
  } finally {
    rejectBusy.value = false;
    rejecting.value = null;
    rejectNote.value = '';
  }
}

const btn = 'px-3 py-2 rounded-lg text-sm font-semibold transition-colors';
</script>

<template>
  <section :aria-label="t('admin.tabs.payments')">
    <div class="flex items-center justify-between mb-4">
      <p class="text-text-secondary text-sm" role="status">{{ t('admin.payments.count', { n: payments.total.value }) }}</p>
      <button type="button" :class="[btn, 'inline-flex items-center gap-1.5 border border-white/10 text-text-secondary hover:text-text-primary']" :disabled="payments.loading.value" @click="payments.refresh()">
        <ArrowPathIcon class="h-4 w-4" :class="{ 'animate-spin': payments.loading.value }" aria-hidden="true" />
        {{ t('admin.refresh') }}
      </button>
    </div>

    <p v-if="payments.error.value" class="text-error text-sm mb-4" role="alert">{{ t(errorMessageKey(payments.error.value), ERROR_MESSAGE_PARAMS) }}</p>
    <p v-if="actionError" class="text-error text-sm mb-4" role="alert">{{ t(actionError, ERROR_MESSAGE_PARAMS) }}</p>
    <p v-if="!payments.items.value.length && !payments.loading.value" class="text-center text-text-secondary py-10">{{ t('admin.payments.empty') }}</p>

    <!-- Tarjetas (móvil) -->
    <ul class="space-y-3 md:hidden">
      <li v-for="p in payments.items.value" :key="p.id" class="rounded-xl border border-white/10 bg-background-card p-4" data-testid="payment-card">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono font-bold text-text-primary">{{ p.code }}</span>
          <span class="text-xs text-text-secondary">{{ age(p.ageMinutes) }}</span>
        </div>
        <p class="text-sm text-text-secondary mt-1">
          {{ t(`subscription.planNames.${p.plan}`) }} · {{ t(`admin.kind.${p.kind}`) }} ·
          <strong class="text-text-primary">{{ formatUsd(p.amountUsd) }}</strong>
        </p>
        <p v-if="p.contact" class="text-sm text-text-secondary break-all">{{ p.contact }}</p>
        <div class="mt-3 grid grid-cols-2 gap-2">
          <button type="button" :class="[btn, 'bg-accent-teal/20 text-accent-teal border border-accent-teal/40']" @click="approving = p">{{ t('admin.approve.action') }}</button>
          <button type="button" :class="[btn, 'bg-error/10 text-error border border-error/40']" @click="rejecting = p">{{ t('admin.reject.action') }}</button>
        </div>
      </li>
    </ul>

    <!-- Tabla (escritorio) -->
    <div v-if="payments.items.value.length" class="hidden md:block overflow-x-auto rounded-xl border border-white/10">
      <table class="w-full text-sm">
        <thead class="bg-background-elevated text-text-secondary text-left">
          <tr>
            <th scope="col" class="px-4 py-3">{{ t('admin.cols.code') }}</th>
            <th scope="col" class="px-4 py-3">{{ t('admin.cols.plan') }}</th>
            <th scope="col" class="px-4 py-3">{{ t('admin.cols.kind') }}</th>
            <th scope="col" class="px-4 py-3">{{ t('admin.cols.amount') }}</th>
            <th scope="col" class="px-4 py-3">{{ t('admin.cols.age') }}</th>
            <th scope="col" class="px-4 py-3">{{ t('admin.cols.contact') }}</th>
            <th scope="col" class="px-4 py-3"><span class="sr-only">{{ t('admin.cols.actions') }}</span></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in payments.items.value" :key="p.id" class="border-t border-white/5">
            <td class="px-4 py-3 font-mono text-text-primary">{{ p.code }}</td>
            <td class="px-4 py-3">{{ t(`subscription.planNames.${p.plan}`) }}</td>
            <td class="px-4 py-3">{{ t(`admin.kind.${p.kind}`) }}</td>
            <td class="px-4 py-3 text-text-primary font-semibold">{{ formatUsd(p.amountUsd) }}</td>
            <td class="px-4 py-3">{{ age(p.ageMinutes) }}</td>
            <td class="px-4 py-3 break-all">{{ p.contact ?? '—' }}</td>
            <td class="px-4 py-3 whitespace-nowrap space-x-2">
              <button type="button" :class="[btn, 'bg-accent-teal/20 text-accent-teal border border-accent-teal/40']" @click="approving = p">{{ t('admin.approve.action') }}</button>
              <button type="button" :class="[btn, 'bg-error/10 text-error border border-error/40']" @click="rejecting = p">{{ t('admin.reject.action') }}</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <ApprovePaymentDialog
      :payment="approving"
      :submit="(body) => payments.approve(approving!.id, body)"
      @close="approving = null"
      @approved="onApproved"
    />
    <ConfirmDialog
      :open="!!rejecting"
      :title="t('admin.reject.title')"
      :message="t('admin.reject.text', { code: rejecting?.code ?? '' })"
      :confirm-label="t('admin.reject.action')"
      :busy="rejectBusy"
      danger
      @cancel="rejecting = null"
      @confirm="confirmReject"
    >
      <label for="reject-note" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.noteLabel') }}</label>
      <textarea data-clarity-mask="True" id="reject-note" v-model="rejectNote" rows="2" maxlength="500" class="w-full mb-5 px-3 py-2 bg-background-deep border border-white/10 rounded-xl text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none"></textarea>
    </ConfirmDialog>
  </section>
</template>
