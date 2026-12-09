import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import router from './router';
import i18n from './i18n';
import { cleanupLegacyStorage } from './utils/storage';
import { installClarity } from './utils/clarity';

cleanupLegacyStorage();
// Analítica fuera de /admin, solo en producción
installClarity(router);

createApp(App)
  .use(router)
  .use(i18n)
  .mount('#app');
