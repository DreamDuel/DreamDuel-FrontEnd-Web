<script lang="ts">
import { PRIVACY_EMAIL, SUPPORT_EMAIL } from '@/config';

/** Fecha de la última modificación del contenido legal */
export const LEGAL_LAST_UPDATED = new Date(2026, 11, 9);

/** Número de secciones de cada documento (legal.<doc>.section1..N en i18n) */
export const LEGAL_DOCS = {
  terms: { sections: 11, email: SUPPORT_EMAIL },
  privacy: { sections: 11, email: PRIVACY_EMAIL }
} as const;
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { LanguageIcon, ArrowLeftIcon } from '@heroicons/vue/24/outline';
import { SUPPORTED_LOCALES, setLocale, type AppLocale } from '@/i18n';

const props = defineProps<{ doc: keyof typeof LEGAL_DOCS }>();

const router = useRouter();
const { t, locale } = useI18n();

const doc = computed(() => LEGAL_DOCS[props.doc]);
const params = { support: SUPPORT_EMAIL, privacy: PRIVACY_EMAIL };
const lastUpdated = computed(() => LEGAL_LAST_UPDATED.toLocaleDateString(locale.value, { dateStyle: 'long' }));

function goBack() {
  if (window.history.state?.back) router.back();
  else void router.push('/');
}

const onLanguage = (event: Event) => setLocale((event.target as HTMLSelectElement).value as AppLocale);
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-background-deep via-background-elevated to-background-deep px-4 py-8">
    <div class="max-w-4xl mx-auto">
      <div class="mb-8">
        <div class="flex justify-between items-center gap-3 mb-6">
          <button
            type="button"
            class="flex items-center space-x-2 px-4 py-2 bg-background-elevated border border-white/10 rounded-lg hover:bg-background-elevated/80 transition-all text-text-secondary"
            @click="goBack"
          >
            <ArrowLeftIcon class="h-5 w-5" aria-hidden="true" />
            <span class="text-sm">{{ t('common.back') }}</span>
          </button>
          <div class="relative flex items-center">
            <LanguageIcon class="h-5 w-5 absolute left-3 text-text-secondary pointer-events-none" aria-hidden="true" />
            <label for="legal-language" class="sr-only">{{ t('legal.language') }}</label>
            <select
              id="legal-language"
              :value="locale"
              class="appearance-none pl-10 pr-4 py-2 bg-background-elevated border border-white/10 rounded-lg text-sm text-text-secondary hover:bg-background-elevated/80 focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none"
              @change="onLanguage"
            >
              <option v-for="lang in SUPPORTED_LOCALES" :key="lang.code" :value="lang.code">{{ lang.name }}</option>
            </select>
          </div>
        </div>

        <h1 class="text-3xl sm:text-4xl font-bold text-text-primary mb-2">{{ t(`legal.${props.doc}.title`) }}</h1>
        <p class="text-text-secondary">{{ t('legal.lastUpdated') }}: {{ lastUpdated }}</p>
      </div>

      <div class="bg-background-card border border-white/10 rounded-2xl p-5 sm:p-8 shadow-2xl backdrop-blur-sm">
        <div class="space-y-6">
          <section v-for="n in doc.sections" :key="n" :aria-labelledby="`legal-${props.doc}-${n}`">
            <h2 :id="`legal-${props.doc}-${n}`" class="text-xl sm:text-2xl font-bold text-text-primary mb-3">
              {{ n }}. {{ t(`legal.${props.doc}.section${n}.title`) }}
            </h2>
            <p class="text-text-secondary leading-relaxed">{{ t(`legal.${props.doc}.section${n}.content`, params) }}</p>
          </section>
        </div>
      </div>

      <div class="mt-8 text-center text-text-secondary text-sm">
        <p>
          {{ t('legal.contact') }}:
          <a :href="`mailto:${doc.email}`" class="underline underline-offset-2 hover:text-primary transition-colors">{{ doc.email }}</a>
        </p>
      </div>
    </div>
  </div>
</template>
