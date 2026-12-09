<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { ArrowRightOnRectangleIcon } from '@heroicons/vue/24/outline';
import AdminPayments from './AdminPayments.vue';
import AdminSubscriptions from './AdminSubscriptions.vue';
import AdminManualForm from './AdminManualForm.vue';
import AdminStats from './AdminStats.vue';
import { useAdminPayments } from '@/composables/useAdminPayments';
import { useAdminSession } from '@/composables/useAdminSession';

type Tab = 'payments' | 'subscriptions' | 'manual' | 'stats';
const TABS: Tab[] = ['payments', 'subscriptions', 'manual', 'stats'];

const { t } = useI18n();
const session = useAdminSession();
// Vive aquí (no en la pestaña) para que el contador del título siga al día en cualquier pestaña
const payments = useAdminPayments();
const tab = ref<Tab>('payments');
const notice = ref('');
let noticeTimer: ReturnType<typeof setTimeout> | undefined;

function showNotice(message: string) {
  notice.value = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => (notice.value = ''), 4000);
}

onBeforeUnmount(() => clearTimeout(noticeTimer));
</script>

<template>
  <div>
    <div class="flex items-center justify-between gap-3 mb-4">
      <h1 class="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-accent-teal text-transparent bg-clip-text">{{ t('admin.title') }}</h1>
      <button type="button" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 text-text-secondary hover:text-text-primary text-sm" @click="session.logout()">
        <ArrowRightOnRectangleIcon class="h-4 w-4" aria-hidden="true" />{{ t('admin.logout') }}
      </button>
    </div>

    <div role="tablist" :aria-label="t('admin.title')" class="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 mb-5 rounded-xl bg-background-elevated border border-white/5 sticky top-2 z-10">
      <button
        v-for="name in TABS"
        :id="`admin-tab-${name}`"
        :key="name"
        type="button"
        role="tab"
        :aria-selected="tab === name"
        :aria-controls="`admin-panel-${name}`"
        class="py-2.5 rounded-lg font-semibold text-sm transition-all"
        :class="tab === name ? 'bg-primary-dark text-white' : 'text-text-secondary hover:text-text-primary'"
        @click="tab = name"
      >
        {{ t(`admin.tabs.${name}`) }}
        <span v-if="name === 'payments' && payments.total.value" class="ml-1 inline-flex min-w-5 justify-center rounded-full bg-accent-crimson px-1.5 text-xs text-white">{{ payments.total.value }}</span>
      </button>
    </div>

    <p v-if="notice" class="mb-4 rounded-xl border border-accent-teal/40 bg-accent-teal/10 px-4 py-3 text-sm text-text-primary" role="status">{{ notice }}</p>

    <div :id="`admin-panel-${tab}`" role="tabpanel" :aria-labelledby="`admin-tab-${tab}`">
      <AdminPayments v-if="tab === 'payments'" :payments="payments" @notice="showNotice" />
      <AdminSubscriptions v-else-if="tab === 'subscriptions'" @notice="showNotice" />
      <AdminManualForm v-else-if="tab === 'manual'" />
      <AdminStats v-else />
    </div>
  </div>
</template>
