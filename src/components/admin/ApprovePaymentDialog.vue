<script setup lang="ts">
import { reactive, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import BaseModal from '../BaseModal.vue';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';
import type { AdminPayment, ApprovePaymentRequest, PlanId } from '@/services/types';
import { formatUsd } from '@/utils/format';

const props = defineProps<{
  payment: AdminPayment | null;
  submit: (body: ApprovePaymentRequest) => Promise<unknown>;
}>();
const emit = defineEmits<{ close: []; approved: [] }>();
const { t } = useI18n();

/** Igual que ApprovePaymentRequest del backend */
const TXN_PATTERN = /^[A-Za-z0-9-]{6,64}$/;
const AMOUNT_PATTERN = /^\d{1,6}(\.\d{1,2})?$/;

const form = reactive({ paypalTxnId: '', amountReceivedUsd: '', plan: 'PE' as PlanId, note: '' });
const errors = reactive({ paypalTxnId: '', amountReceivedUsd: '' });
const busy = ref(false);
const serverError = ref('');

watch(
  () => props.payment,
  (payment) => {
    if (!payment) return;
    Object.assign(form, { paypalTxnId: '', amountReceivedUsd: payment.amountUsd, plan: payment.plan, note: '' });
    Object.assign(errors, { paypalTxnId: '', amountReceivedUsd: '' });
    serverError.value = '';
  },
  { immediate: true }
);

function validate(): boolean {
  const txn = form.paypalTxnId.trim();
  const amount = form.amountReceivedUsd.trim().replace(',', '.');
  errors.paypalTxnId = !txn ? 'admin.approve.txnRequired' : TXN_PATTERN.test(txn) ? '' : 'admin.approve.txnInvalid';
  errors.amountReceivedUsd = !amount
    ? 'admin.approve.amountRequired'
    : AMOUNT_PATTERN.test(amount) && Number(amount) > 0
      ? ''
      : 'admin.approve.amountInvalid';
  return !errors.paypalTxnId && !errors.amountReceivedUsd;
}

async function onSubmit() {
  if (!props.payment || busy.value || !validate()) return;
  busy.value = true;
  serverError.value = '';
  try {
    await props.submit({
      paypalTxnId: form.paypalTxnId.trim().toUpperCase(),
      amountReceivedUsd: Number(form.amountReceivedUsd.trim().replace(',', '.')).toFixed(2),
      plan: form.plan !== props.payment.plan ? form.plan : undefined,
      note: form.note.trim() || undefined
    });
    emit('approved');
  } catch (err) {
    serverError.value = errorMessageKey(err);
  } finally {
    busy.value = false;
  }
}

const inputClass =
  'w-full px-3 py-2.5 bg-background-deep border border-white/10 rounded-xl text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none';
</script>

<template>
  <BaseModal :open="!!payment" panel-class="bg-background-card rounded-2xl p-5 sm:p-6 max-w-md w-full border border-white/10 shadow-2xl max-h-[92vh] overflow-y-auto" @close="emit('close')">
    <template #default="{ titleId }">
      <form v-if="payment" novalidate class="space-y-4" data-testid="approve-form" @submit.prevent="onSubmit">
        <div>
          <h2 :id="titleId" class="text-xl font-bold text-text-primary">{{ t('admin.approve.title') }}</h2>
          <p class="text-text-secondary text-sm mt-1">
            <span class="font-mono text-text-primary">{{ payment.code }}</span> · {{ t('admin.approve.expected', { amount: formatUsd(payment.amountUsd) }) }}
          </p>
        </div>

        <div>
          <label for="approve-txn" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.approve.txnLabel') }} *</label>
          <input data-clarity-mask="True" id="approve-txn" v-model="form.paypalTxnId" :class="inputClass" class="font-mono uppercase" autocomplete="off" maxlength="64" required :aria-invalid="!!errors.paypalTxnId" aria-describedby="approve-txn-error" data-autofocus />
          <p v-if="errors.paypalTxnId" id="approve-txn-error" class="text-error text-xs mt-1">{{ t(errors.paypalTxnId) }}</p>
        </div>

        <div>
          <label for="approve-amount" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.approve.amountLabel') }} *</label>
          <input data-clarity-mask="True" id="approve-amount" v-model="form.amountReceivedUsd" :class="inputClass" inputmode="decimal" autocomplete="off" required :aria-invalid="!!errors.amountReceivedUsd" aria-describedby="approve-amount-error" />
          <p v-if="errors.amountReceivedUsd" id="approve-amount-error" class="text-error text-xs mt-1">{{ t(errors.amountReceivedUsd) }}</p>
        </div>

        <div>
          <label for="approve-plan" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.approve.planLabel') }}</label>
          <select id="approve-plan" v-model="form.plan" :class="inputClass">
            <option value="PE">{{ t('subscription.planNames.PE') }}</option>
            <option value="INTL">{{ t('subscription.planNames.INTL') }}</option>
          </select>
          <p class="text-text-secondary text-xs mt-1">{{ t('admin.approve.planHint') }}</p>
        </div>

        <div>
          <label for="approve-note" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.noteLabel') }}</label>
          <textarea data-clarity-mask="True" id="approve-note" v-model="form.note" :class="inputClass" rows="2" maxlength="500"></textarea>
        </div>

        <p v-if="serverError" class="text-error text-sm" role="alert">{{ t(serverError, ERROR_MESSAGE_PARAMS) }}</p>

        <div class="flex flex-col-reverse sm:flex-row gap-3">
          <button type="button" class="flex-1 px-5 py-3 rounded-xl border border-white/10 text-text-primary font-semibold" @click="emit('close')">{{ t('common.cancel') }}</button>
          <button type="submit" :disabled="busy" class="flex-1 px-5 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-primary to-accent-teal disabled:opacity-60">
            {{ busy ? t('common.loading') : t('admin.approve.submit') }}
          </button>
        </div>
      </form>
    </template>
  </BaseModal>
</template>
