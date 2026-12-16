<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { ArrowLeftIcon, CheckCircleIcon, CreditCardIcon, LanguageIcon } from '@heroicons/vue/24/outline';
import ConfirmDialog from '@/components/ConfirmDialog.vue';
import PlanStatusDot from '@/components/PlanStatusDot.vue';
import { useSubscription } from '@/composables/useSubscription';
import { SUPPORTED_LOCALES, setLocale, type AppLocale } from '@/i18n';

const router = useRouter();
const { t, locale } = useI18n();
const sub = useSubscription();
const confirmForget = ref(false);
const successMessage = ref('');
let successTimeout: ReturnType<typeof setTimeout> | undefined;

const showSuccess = (message: string) => {
  successMessage.value = message;
  clearTimeout(successTimeout);
  successTimeout = setTimeout(() => (successMessage.value = ''), 3000);
};

const forget = () => {
  confirmForget.value = false;
  sub.forget();
  showSuccess(t('settings.subscription.forgotten'));
};

const changeLanguage = (code: AppLocale) => {
  setLocale(code);
  showSuccess(t('settings.preferences.languageChanged'));
};
</script>

<template>
  <div class="min-h-screen bg-background-deep pb-20">
    <!-- Success Message -->
    <div v-if="successMessage" class="fixed top-4 right-4 z-50 max-w-md animate-fade-in" role="status">
      <div class="bg-accent-teal/20 border border-accent-teal text-white px-6 py-4 rounded-xl flex items-center space-x-3">
        <CheckCircleIcon class="h-6 w-6 text-accent-teal flex-shrink-0" aria-hidden="true" />
        <p>{{ successMessage }}</p>
      </div>
    </div>

    <div class="max-w-4xl mx-auto px-4 py-8">
      <!-- Header -->
      <div class="flex items-center space-x-4 mb-8">
        <button
          type="button"
          :aria-label="t('common.back')"
          class="p-2 hover:bg-background-card rounded-lg transition-colors"
          @click="router.back()"
        >
          <ArrowLeftIcon class="h-6 w-6 text-text-secondary" aria-hidden="true" />
        </button>
        <h1 class="text-3xl font-bold text-text-primary">{{ t('settings.title') }}</h1>
      </div>

      <!-- Preferences Section -->
      <div class="bg-background-card rounded-2xl p-6 mb-6">
        <h2 class="text-xl font-bold text-text-primary mb-6">{{ t('settings.preferences.title') }}</h2>
        
        <div class="space-y-6">
          <!-- Language Selector -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center space-x-2">
                <LanguageIcon class="h-5 w-5 text-text-secondary" aria-hidden="true" />
                <div>
                  <p id="settings-language-label" class="text-text-primary font-medium">{{ t('settings.preferences.language') }}</p>
                  <p class="text-text-secondary text-sm">{{ t('settings.preferences.languageDesc') }}</p>
                </div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3" role="group" aria-labelledby="settings-language-label">
              <button
                v-for="lang in SUPPORTED_LOCALES"
                :key="lang.code"
                type="button"
                :aria-pressed="locale === lang.code"
                :class="[
                  'flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all',
                  locale === lang.code
                    ? 'bg-primary-dark text-white ring-2 ring-primary/50'
                    : 'bg-background-elevated text-text-secondary hover:bg-background-elevated/70 border border-white/10'
                ]"
                @click="changeLanguage(lang.code)"
              >
                <span class="text-2xl" aria-hidden="true">{{ lang.flag }}</span>
                <span>{{ lang.name }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Subscription Section -->
      <div class="bg-background-card rounded-2xl p-6 mb-6">
        <h2 class="text-xl font-bold text-text-primary mb-4">{{ t('settings.subscription.title') }}</h2>
        <div class="space-y-3">
          <router-link
            :to="sub.hasCode.value ? '/account' : '/subscribe'"
            class="flex items-center justify-between gap-3 w-full px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-background-elevated rounded-xl transition-colors"
          >
            <span class="flex items-center gap-2">
              <CreditCardIcon class="h-5 w-5" aria-hidden="true" />
              {{ sub.hasCode.value ? t('settings.subscription.manage') : t('settings.subscription.subscribe') }}
            </span>
            <PlanStatusDot :status="sub.status.value" />
          </router-link>
          <button
            v-if="sub.hasCode.value"
            type="button"
            class="w-full text-left px-4 py-3 text-text-secondary hover:text-error hover:bg-background-elevated rounded-xl transition-colors"
            @click="confirmForget = true"
          >
            {{ t('account.forget') }}
          </button>
        </div>
      </div>

      <ConfirmDialog
        :open="confirmForget"
        :title="t('account.forgetTitle')"
        :message="t('account.forgetText')"
        :confirm-label="t('account.forgetConfirm')"
        danger
        @cancel="confirmForget = false"
        @confirm="forget"
      />

      <!-- Legal Section -->
      <div class="bg-background-card rounded-2xl p-6">
        <h2 class="text-xl font-bold text-text-primary mb-4">{{ t('settings.legal.title') }}</h2>
        <div class="space-y-3">
          <router-link to="/terms" class="block w-full text-left px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-background-elevated rounded-xl transition-colors">
            {{ t('settings.legal.terms') }}
          </router-link>
          <router-link to="/privacy" class="block w-full text-left px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-background-elevated rounded-xl transition-colors">
            {{ t('settings.legal.privacy') }}
          </router-link>
          <a href="https://www.dreamduel.lat" target="_blank" rel="noopener noreferrer" class="block w-full text-left px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-background-elevated rounded-xl transition-colors">
            {{ t('settings.legal.about') }}
            <span class="sr-only">{{ t('common.opensNewTab') }}</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
