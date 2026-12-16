<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import SubscribeForm from '@/components/SubscribeForm.vue';
import PaymentSteps from '@/components/PaymentSteps.vue';
import RedeemCodeForm from '@/components/RedeemCodeForm.vue';
import { usePlans } from '@/composables/usePlans';
import { useSubscription } from '@/composables/useSubscription';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';
import type { PaymentInstructions, PlanId } from '@/services/types';
import { preselectPlan } from '@/utils/subscriptionCode';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const plansStore = usePlans();
const subscription = useSubscription();

const tab = ref<'new' | 'code'>(route.query.tab === 'code' ? 'code' : 'new');
const plan = ref<PlanId>(preselectPlan(route.query.plan));
const contact = ref('');
const busy = ref(false);
const errorKey = ref('');
const instructions = shallowRef<PaymentInstructions | null>(null);

const activated = computed(() => subscription.status.value === 'active');
const planDisplay = computed(() => plansStore.planById(instructions.value?.plan)?.display);

async function getCode() {
  busy.value = true;
  errorKey.value = '';
  try {
    instructions.value = await subscription.create(plan.value, contact.value);
  } catch (err) {
    errorKey.value = errorMessageKey(err);
  } finally {
    busy.value = false;
  }
}

function startCreating() {
  subscription.acknowledgeActivation();
  router.push({ name: 'images' });
}

const tabClass = (active: boolean) =>
  active ? 'bg-primary-dark text-white shadow-lg shadow-primary/30' : 'text-text-secondary hover:text-text-primary';
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-background-deep via-background-elevated to-background-deep px-4 py-10 sm:py-16">
    <div class="max-w-2xl mx-auto">
      <header class="text-center mb-8">
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent-teal text-transparent bg-clip-text inline-block mb-3">
          {{ instructions ? t('payment.title') : t('subscribe.title') }}
        </h1>
        <p class="text-text-secondary sm:text-lg">{{ instructions ? t('payment.subtitle') : t('subscribe.subtitle') }}</p>
      </header>

      <div class="bg-background-card border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl">
        <PaymentSteps
          v-if="instructions"
          :code="instructions.code"
          :amount-usd="instructions.amountUsd"
          :plan-display="planDisplay"
          :paypal-me-url="instructions.paypalMeUrl"
          :expires-at="instructions.paymentExpiresAt"
          :support-hours="plansStore.supportHours.value"
          :estimated-wait="plansStore.estimatedWait.value"
          :activated="activated"
          @start="startCreating"
        />

        <template v-else>
          <div role="tablist" :aria-label="t('subscribe.title')" class="grid grid-cols-2 gap-1 p-1 mb-6 rounded-xl bg-background-elevated border border-white/5">
            <button id="tab-new" type="button" role="tab" :aria-selected="tab === 'new'" aria-controls="panel-new" class="py-2.5 rounded-lg font-semibold text-sm transition-all" :class="tabClass(tab === 'new')" @click="tab = 'new'">
              {{ t('subscribe.tabNew') }}
            </button>
            <button id="tab-code" type="button" role="tab" :aria-selected="tab === 'code'" aria-controls="panel-code" class="py-2.5 rounded-lg font-semibold text-sm transition-all" :class="tabClass(tab === 'code')" @click="tab = 'code'">
              {{ t('subscribe.tabCode') }}
            </button>
          </div>

          <div v-if="tab === 'new'" id="panel-new" role="tabpanel" aria-labelledby="tab-new">
            <p v-if="plansStore.loading.value && !plansStore.plans.value.length" class="text-center text-text-secondary py-10" role="status">{{ t('common.loading') }}</p>
            <div v-else-if="plansStore.error.value && !plansStore.plans.value.length" class="text-center py-8" role="alert">
              <p class="text-error mb-4">{{ t(errorMessageKey(plansStore.error.value), ERROR_MESSAGE_PARAMS) }}</p>
              <button type="button" class="px-5 py-2 rounded-lg bg-primary-dark text-white font-semibold" @click="plansStore.reload()">{{ t('common.retry') }}</button>
            </div>
            <SubscribeForm
              v-else
              v-model:plan="plan"
              v-model:contact="contact"
              :plans="plansStore.plans.value"
              :daily-limit="plansStore.dailyLimit.value"
              :subscription-days="plansStore.subscriptionDays.value"
              :busy="busy"
              :error-key="errorKey"
              @submit="getCode"
            />
          </div>

          <div v-else id="panel-code" role="tabpanel" aria-labelledby="tab-code">
            <RedeemCodeForm :verify="subscription.verifyCode" @verified="router.push({ name: 'account' })" />
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
