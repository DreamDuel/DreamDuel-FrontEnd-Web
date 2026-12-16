<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { LockClosedIcon } from '@heroicons/vue/24/outline';
import { useAdminSession } from '@/composables/useAdminSession';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';

const { t } = useI18n();
const session = useAdminSession();
const token = ref('');
const busy = ref(false);
const errorKey = ref('');

async function submit() {
  if (!token.value.trim()) {
    errorKey.value = 'admin.login.required';
    return;
  }
  busy.value = true;
  errorKey.value = '';
  try {
    await session.login(token.value);
    token.value = '';
  } catch (err) {
    errorKey.value = errorMessageKey(err);
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <form class="max-w-sm mx-auto bg-background-card border border-white/10 rounded-2xl p-6 shadow-2xl space-y-4" novalidate @submit.prevent="submit">
    <div class="flex items-center gap-2">
      <LockClosedIcon class="h-6 w-6 text-primary" aria-hidden="true" />
      <h1 class="text-2xl font-bold text-text-primary">{{ t('admin.login.title') }}</h1>
    </div>
    <p class="text-text-secondary text-sm">{{ t('admin.login.text') }}</p>
    <div>
      <label for="admin-token" class="block text-text-primary font-semibold mb-2">{{ t('admin.login.tokenLabel') }}</label>
      <input data-clarity-mask="True"
        id="admin-token"
        v-model="token"
        type="password"
        autocomplete="off"
        spellcheck="false"
        :aria-invalid="!!errorKey"
        :aria-describedby="errorKey ? 'admin-token-error' : undefined"
        class="w-full px-4 py-3 bg-background-deep border border-white/10 rounded-xl text-text-primary font-mono focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none"
      />
      <p v-if="errorKey" id="admin-token-error" class="text-error text-sm mt-2" role="alert">{{ t(errorKey, ERROR_MESSAGE_PARAMS) }}</p>
    </div>
    <button
      type="submit"
      :disabled="busy"
      class="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-primary to-accent-teal hover:shadow-lg hover:shadow-primary/30 disabled:opacity-60 disabled:cursor-wait"
    >
      {{ busy ? t('common.loading') : t('admin.login.submit') }}
    </button>
  </form>
</template>
