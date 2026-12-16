<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { ArrowTopRightOnSquareIcon, BellAlertIcon, CheckBadgeIcon, LightBulbIcon } from '@heroicons/vue/24/outline';
import CopyButton from './CopyButton.vue';
import { SUPPORT_EMAIL } from '@/config';
import { formatDateTime, formatUsd } from '@/utils/format';

const props = withDefaults(
  defineProps<{
    code: string;
    amountUsd: string;
    planDisplay?: string;
    paypalMeUrl: string | null;
    expiresAt?: string | null;
    supportHours: string;
    estimatedWait: string;
    /** Es una renovación: los días se suman */
    renewal?: boolean;
    /** Ya se aprobó el pago */
    activated?: boolean;
  }>(),
  { planDisplay: undefined, expiresAt: null, renewal: false, activated: false }
);

const emit = defineEmits<{ start: [] }>();
const { t, locale } = useI18n();

const notificationsSupported = typeof Notification !== 'undefined';
const permission = ref(notificationsSupported ? Notification.permission : 'denied');
const askNotifications = async () => {
  if (!notificationsSupported) return;
  permission.value = await Notification.requestPermission();
};

const amount = computed(() => formatUsd(props.amountUsd));
const expires = computed(() => (props.expiresAt ? formatDateTime(props.expiresAt, locale.value) : ''));
const stepClass = 'flex gap-3 sm:gap-4 p-4 rounded-xl bg-background-elevated border border-white/5';
const numberClass =
  'flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent-teal text-white font-bold flex items-center justify-center';
</script>

<template>
  <section class="space-y-5" :aria-label="t('payment.title')">
    <!-- Código y monto -->
    <div class="text-center rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-accent-crimson/10 p-5 sm:p-6">
      <p class="text-text-secondary text-sm mb-2">{{ renewal ? t('payment.renewalCodeLabel') : t('payment.codeLabel') }}</p>
      <p class="font-mono text-3xl sm:text-4xl font-bold tracking-wider text-text-primary break-all" data-clarity-mask="True" data-testid="payment-code">{{ code }}</p>
      <div class="mt-3 flex justify-center">
        <CopyButton :text="code" :label="t('payment.copyCode')" />
      </div>
      <p class="mt-4 text-text-secondary text-sm">
        {{ t('payment.amountLabel') }}
        <strong class="text-text-primary text-lg">{{ amount }}</strong>
        <span v-if="planDisplay"> ({{ planDisplay }})</span>
      </p>
      <p v-if="renewal" class="mt-2 text-accent-teal text-sm">{{ t('payment.renewalAddsDays') }}</p>
    </div>

    <!-- Activada -->
    <div v-if="activated" class="rounded-2xl border-2 border-accent-teal/50 bg-accent-teal/10 p-5 text-center" role="status">
      <CheckBadgeIcon class="h-10 w-10 text-accent-teal mx-auto mb-2" aria-hidden="true" />
      <p class="text-lg font-bold text-text-primary">{{ renewal ? t('payment.renewedTitle') : t('payment.activatedTitle') }}</p>
      <p class="text-text-secondary text-sm mt-1 mb-4">{{ t('payment.activatedText') }}</p>
      <button
        type="button"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent-teal text-white font-bold hover:shadow-lg hover:shadow-primary/40 transition-all"
        @click="emit('start')"
      >
        {{ t('payment.startCreating') }}
      </button>
    </div>

    <template v-else>
      <!-- Pasos -->
      <ol class="space-y-3">
        <li :class="stepClass">
          <span :class="numberClass" aria-hidden="true">1</span>
          <div>
            <p class="font-semibold text-text-primary">{{ t('payment.step1Title') }}</p>
            <p class="text-text-secondary text-sm">{{ t('payment.step1Text') }}</p>
          </div>
        </li>
        <li :class="stepClass">
          <span :class="numberClass" aria-hidden="true">2</span>
          <div class="flex-1">
            <p class="font-semibold text-text-primary">{{ t('payment.step2Title', { amount }) }}</p>
            <p class="text-text-secondary text-sm">
              {{ t('payment.step2Before') }} <strong class="text-accent-crimson">{{ t('payment.step2Emphasis') }}</strong>
            </p>
            <a
              v-if="paypalMeUrl"
              :href="paypalMeUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-3 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0070BA] hover:bg-[#005EA6] text-white font-bold transition-colors"
            >
              {{ t('payment.payWithPaypal') }}
              <ArrowTopRightOnSquareIcon class="h-4 w-4" aria-hidden="true" />
              <span class="sr-only">{{ t('common.opensNewTab') }}</span>
            </a>
            <p v-else class="mt-2 text-warning text-sm">{{ t('payment.paypalUnavailable', { email: SUPPORT_EMAIL }) }}</p>
          </div>
        </li>
        <li :class="stepClass">
          <span :class="numberClass" aria-hidden="true">3</span>
          <div>
            <p class="font-semibold text-text-primary">{{ t('payment.step3Title') }}</p>
            <p class="text-text-secondary text-sm">{{ t('payment.step3Text', { hours: supportHours, wait: estimatedWait }) }}</p>
          </div>
        </li>
      </ol>

      <p class="flex gap-2 text-sm text-text-secondary rounded-xl border border-warning/30 bg-warning/5 p-3">
        <LightBulbIcon class="h-5 w-5 text-warning flex-shrink-0" aria-hidden="true" />
        <span>{{ t('payment.goodsAndServicesTip') }}</span>
      </p>

      <!-- Esperando verificación -->
      <div class="rounded-2xl border border-white/10 bg-background-elevated p-5 text-center" role="status" aria-live="polite">
        <div class="flex items-center justify-center gap-3">
          <span class="relative flex h-3 w-3" aria-hidden="true">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-warning opacity-75"></span>
            <span class="relative inline-flex rounded-full h-3 w-3 bg-warning"></span>
          </span>
          <p class="font-semibold text-text-primary">{{ t('payment.waiting') }}</p>
        </div>
        <p class="text-text-secondary text-sm mt-2">{{ t('payment.waitingText') }}</p>
        <p v-if="expires" class="text-text-secondary text-xs mt-2">{{ t('payment.expiresAt', { date: expires }) }}</p>
        <button
          v-if="notificationsSupported && permission === 'default'"
          type="button"
          class="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/40 text-primary-light text-sm font-semibold hover:bg-primary/10 transition-colors"
          @click="askNotifications"
        >
          <BellAlertIcon class="h-4 w-4" aria-hidden="true" />
          {{ t('payment.notifyMe') }}
        </button>
        <p v-else-if="permission === 'granted'" class="mt-3 text-accent-teal text-xs">{{ t('payment.notifyOn') }}</p>
      </div>
    </template>
  </section>
</template>
