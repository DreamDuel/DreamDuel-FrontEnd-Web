<script setup lang="ts">
import { computed, reactive, ref, shallowRef } from 'vue';
import { useI18n } from 'vue-i18n';
import CopyButton from '../CopyButton.vue';
import { useAdminSession } from '@/composables/useAdminSession';
import { createManualSubscription } from '@/services/admin';
import { ERROR_MESSAGE_PARAMS, errorMessageKey } from '@/services/errors';
import type { AdminSubscription, PlanId } from '@/services/types';

const { t } = useI18n();
const session = useAdminSession();

const form = reactive({ plan: 'PE' as PlanId, days: 30, note: '', contact: '' });
const busy = ref(false);
const errorKey = ref('');
const created = shallowRef<AdminSubscription | null>(null);
const daysValid = computed(() => Number.isInteger(form.days) && form.days >= 1 && form.days <= 365);

async function submit() {
  if (!daysValid.value || busy.value) return;
  busy.value = true;
  errorKey.value = '';
  try {
    created.value = await session.run((token) =>
      createManualSubscription(token, {
        plan: form.plan,
        days: form.days,
        note: form.note.trim() || undefined,
        contact: form.contact.trim() || undefined
      })
    );
    form.note = '';
    form.contact = '';
  } catch (err) {
    errorKey.value = errorMessageKey(err);
  } finally {
    busy.value = false;
  }
}

const inputClass = 'w-full px-3 py-2.5 bg-background-deep border border-white/10 rounded-xl text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none';
</script>

<template>
  <section class="max-w-md space-y-5" :aria-label="t('admin.tabs.manual')">
    <form class="space-y-4" novalidate data-testid="manual-form" @submit.prevent="submit">
      <p class="text-text-secondary text-sm">{{ t('admin.manual.text') }}</p>
      <div>
        <label for="manual-plan" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.approve.planLabel') }}</label>
        <select id="manual-plan" v-model="form.plan" :class="inputClass">
          <option value="PE">{{ t('subscription.planNames.PE') }}</option>
          <option value="INTL">{{ t('subscription.planNames.INTL') }}</option>
        </select>
      </div>
      <div>
        <label for="manual-days" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.daysLabel') }}</label>
        <input data-clarity-mask="True" id="manual-days" v-model.number="form.days" type="number" min="1" max="365" :class="inputClass" :aria-invalid="!daysValid" aria-describedby="manual-days-error" />
        <p v-if="!daysValid" id="manual-days-error" class="text-error text-xs mt-1">{{ t('admin.daysInvalid') }}</p>
      </div>
      <div>
        <label for="manual-contact" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.manual.contactLabel') }}</label>
        <input data-clarity-mask="True" id="manual-contact" v-model="form.contact" type="email" maxlength="254" :class="inputClass" />
      </div>
      <div>
        <label for="manual-note" class="block text-sm font-semibold text-text-primary mb-1">{{ t('admin.noteLabel') }}</label>
        <textarea data-clarity-mask="True" id="manual-note" v-model="form.note" rows="2" maxlength="500" :class="inputClass"></textarea>
      </div>
      <p v-if="errorKey" class="text-error text-sm" role="alert">{{ t(errorKey, ERROR_MESSAGE_PARAMS) }}</p>
      <button type="submit" :disabled="busy || !daysValid" class="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-primary to-accent-teal disabled:opacity-60">
        {{ busy ? t('common.loading') : t('admin.manual.submit') }}
      </button>
    </form>

    <div v-if="created" class="rounded-2xl border-2 border-accent-teal/50 bg-accent-teal/10 p-5 text-center" role="status">
      <p class="text-text-secondary text-sm mb-1">{{ t('admin.manual.created') }}</p>
      <p class="font-mono text-2xl font-bold text-text-primary mb-3" data-testid="manual-code">{{ created.code }}</p>
      <CopyButton :text="created.code" />
    </div>
  </section>
</template>
