<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { CheckBadgeIcon } from '@heroicons/vue/24/outline';
import SubscriptionSummary from '@/components/SubscriptionSummary.vue';
import PaymentSteps from '@/components/PaymentSteps.vue';
import ConfirmDialog from '@/components/ConfirmDialog.vue';
import { usePlans } from '@/composables/usePlans';
import { useSubscription } from '@/composables/useSubscription';
import { SUPPORT_EMAIL } from '@/config';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';
import type { PaymentInstructions } from '@/services/types';

const { t } = useI18n();
const router = useRouter();
const plansStore = usePlans();
const sub = useSubscription();

const renewal = shallowRef<PaymentInstructions | null>(null);
const renewing = ref(false);
const actionError = ref('');
const confirmForget = ref(false);

onMounted(() => void sub.refresh());

// Cuando el pago pendiente desaparece (aprobado o vencido), las instrucciones pedidas ya no valen
watch(sub.pendingPayment, (now, before) => {
  if (before && !now) renewal.value = null;
});

/** Pago a mostrar: la renovación pedida ahora o el pago pendiente que ya existe */
const payment = computed(() => {
  const pending = sub.pendingPayment.value;
  if (pending) return { ...pending, renewal: sub.status.value !== 'pending' };
  if (renewal.value) return { amountUsd: renewal.value.amountUsd, paypalMeUrl: renewal.value.paypalMeUrl, expiresAt: renewal.value.paymentExpiresAt, renewal: true };
  return null;
});
const canRenew = computed(() => (sub.status.value === 'active' || sub.status.value === 'expired') && !sub.pendingPayment.value);
const invalid = computed(() => sub.status.value === 'rejected' || sub.status.value === 'cancelled');
const supportHref = computed(() => `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`DreamDuel ${sub.code.value ?? ''}`)}`);

async function renew() {
  renewing.value = true;
  actionError.value = '';
  try {
    renewal.value = await sub.renew();
  } catch (err) {
    actionError.value = errorMessageKey(err);
  } finally {
    renewing.value = false;
  }
}

function newCode() {
  sub.forget();
  router.push({ name: 'subscribe' });
}

function startCreating() {
  sub.acknowledgeActivation();
  router.push({ name: 'images' });
}

const primaryButton =
  'px-5 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-primary to-accent-teal hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-60 disabled:cursor-wait';
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-background-deep via-background-elevated to-background-deep px-4 py-10 sm:py-16">
    <div class="max-w-2xl mx-auto space-y-6">
      <h1 class="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent-teal text-transparent bg-clip-text">{{ t('account.title') }}</h1>

      <p v-if="!sub.data.value && sub.loading.value" class="text-text-secondary text-center py-10" role="status">{{ t('common.loading') }}</p>
      <div v-else-if="!sub.data.value && sub.error.value" class="bg-background-card rounded-2xl p-6 text-center" role="alert">
        <p class="text-error mb-4">{{ t(errorMessageKey(sub.error.value), ERROR_MESSAGE_PARAMS) }}</p>
        <button type="button" :class="primaryButton" @click="sub.refresh()">{{ t('common.retry') }}</button>
      </div>

      <template v-if="sub.data.value">
        <div v-if="sub.justActivated.value" class="rounded-2xl border-2 border-accent-teal/50 bg-accent-teal/10 p-5 text-center" role="status">
          <CheckBadgeIcon class="h-10 w-10 text-accent-teal mx-auto mb-2" aria-hidden="true" />
          <p class="text-lg font-bold text-text-primary">{{ t('payment.activatedTitle') }}</p>
          <button type="button" :class="[primaryButton, 'mt-4']" @click="startCreating">{{ t('payment.startCreating') }}</button>
        </div>

        <SubscriptionSummary :subscription="sub.data.value" />

        <section v-if="sub.status.value === 'expired' || invalid" class="bg-background-card border border-accent-crimson/30 rounded-2xl p-5 sm:p-6" role="status">
          <p class="text-text-primary font-semibold mb-1">{{ t(`account.statusTitle.${sub.status.value}`) }}</p>
          <p class="text-text-secondary text-sm">{{ t(`account.statusText.${sub.status.value}`, { email: SUPPORT_EMAIL }) }}</p>
          <div class="mt-4 flex flex-wrap gap-3">
            <button v-if="invalid" type="button" :class="primaryButton" @click="newCode">{{ t('account.newCode') }}</button>
            <a :href="supportHref" class="px-5 py-3 rounded-xl border border-white/10 text-text-secondary hover:text-text-primary font-semibold">{{ t('account.contactSupport') }}</a>
          </div>
        </section>

        <section v-if="canRenew" class="bg-background-card border border-white/10 rounded-2xl p-5 sm:p-6">
          <h2 class="text-xl font-bold text-text-primary mb-1">{{ t('account.renewTitle') }}</h2>
          <p class="text-text-secondary text-sm mb-4">{{ t('account.renewText') }}</p>
          <button type="button" :class="primaryButton" :disabled="renewing" @click="renew">{{ renewing ? t('common.loading') : t('account.renew') }}</button>
          <p v-if="actionError" class="text-error text-sm mt-3" role="alert">{{ t(actionError, ERROR_MESSAGE_PARAMS) }}</p>
        </section>

        <section v-if="payment" class="bg-background-card border border-white/10 rounded-2xl p-5 sm:p-6">
          <h2 class="text-xl font-bold text-text-primary mb-4">{{ payment.renewal ? t('account.renewalPending') : t('payment.title') }}</h2>
          <PaymentSteps
            :code="sub.data.value.code"
            :amount-usd="payment.amountUsd"
            :paypal-me-url="payment.paypalMeUrl"
            :expires-at="payment.expiresAt"
            :support-hours="plansStore.supportHours.value"
            :estimated-wait="plansStore.estimatedWait.value"
            :renewal="payment.renewal"
            :activated="false"
          />
        </section>
      </template>

      <div v-if="sub.hasCode.value" class="text-center pt-2">
        <button type="button" class="text-sm text-text-secondary hover:text-error underline underline-offset-4" @click="confirmForget = true">{{ t('account.forget') }}</button>
      </div>
    </div>

    <ConfirmDialog
      :open="confirmForget"
      :title="t('account.forgetTitle')"
      :message="t('account.forgetText')"
      :confirm-label="t('account.forgetConfirm')"
      danger
      @cancel="confirmForget = false"
      @confirm="confirmForget = false; newCode()"
    />
  </div>
</template>
