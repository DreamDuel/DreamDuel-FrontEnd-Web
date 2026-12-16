<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { CheckBadgeIcon, XMarkIcon } from '@heroicons/vue/24/outline';
import { useSubscription } from '@/composables/useSubscription';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const sub = useSubscription();

// En /subscribe y /account el aviso ya se muestra dentro de la página
const visible = computed(
  () => sub.justActivated.value && !route.meta.hideNavigation && route.name !== 'subscribe' && route.name !== 'account'
);

function start() {
  sub.acknowledgeActivation();
  router.push({ name: 'images' });
}
</script>

<template>
  <Transition name="fade">
    <div
      v-if="visible"
      class="fixed z-[55] left-3 right-3 bottom-20 md:bottom-auto md:top-20 md:left-auto md:right-6 md:w-96 rounded-2xl border border-accent-teal/50 bg-background-card/95 backdrop-blur p-4 shadow-2xl shadow-accent-teal/20"
      role="status"
      aria-live="polite"
    >
      <div class="flex items-start gap-3">
        <CheckBadgeIcon class="h-7 w-7 text-accent-teal flex-shrink-0" aria-hidden="true" />
        <div class="flex-1">
          <p class="font-bold text-text-primary">{{ t('payment.activatedTitle') }}</p>
          <p class="text-text-secondary text-sm">{{ t('payment.activatedText') }}</p>
          <button type="button" class="mt-3 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent-teal text-white text-sm font-bold" @click="start">
            {{ t('payment.startCreating') }}
          </button>
        </div>
        <button type="button" class="p-1 rounded-lg text-text-secondary hover:text-text-primary" :aria-label="t('common.close')" @click="sub.acknowledgeActivation()">
          <XMarkIcon class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </Transition>
</template>
