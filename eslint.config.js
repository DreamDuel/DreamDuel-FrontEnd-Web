import pluginVue from 'eslint-plugin-vue';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';

export default defineConfigWithVueTs(
  // .github/modernize/ es una carpeta local de herramientas (ignorada por git), no código del proyecto
  { ignores: ['dist/**', 'coverage/**', '.github/modernize/**'] },
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  {
    rules: {
      'vue/multi-word-component-names': 'off',
      'no-console': ['warn', { allow: ['warn', 'error'] }]
    }
  }
);
