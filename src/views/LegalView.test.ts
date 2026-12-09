import { afterEach, describe, expect, it } from 'vitest';
import { enableAutoUnmount } from '@vue/test-utils';
import LegalView, { LEGAL_DOCS } from './LegalView.vue';
import { PRIVACY_EMAIL, SUPPORT_EMAIL } from '@/config';
import es from '@/locales/es';
import { mountWithApp } from '@/test/helpers';

enableAutoUnmount(afterEach);

const sectionKeys = (doc: 'terms' | 'privacy') => Object.keys(es.legal[doc]).filter((key) => /^section\d+$/.test(key));

describe('LegalView', () => {
  it.each(['terms', 'privacy'] as const)('muestra todas las secciones de %s', async (doc) => {
    expect(LEGAL_DOCS[doc].sections).toBe(sectionKeys(doc).length);
    const { wrapper } = await mountWithApp(LegalView, { path: `/${doc}`, props: { doc } });

    expect(wrapper.findAll('section h2')).toHaveLength(LEGAL_DOCS[doc].sections);
    expect(wrapper.text()).not.toMatch(/legal\.\w+\.section/);
    expect(wrapper.find('label[for="legal-language"]').exists()).toBe(true);
  });

  it('los términos cubren suscripción por PayPal sin renovación automática, límite diario, contenido y reembolsos', async () => {
    const { wrapper } = await mountWithApp(LegalView, { path: '/terms', props: { doc: 'terms' } });
    const text = wrapper.text();

    expect(text).toContain('PayPal');
    expect(text).toContain('No hay renovación automática');
    expect(text).toContain('20 imágenes al día');
    expect(text).toContain('Las generaciones que fallan no cuentan');
    expect(text).toContain('apto para todo público');
    expect(text).toContain('Reembolsos');
    expect(text).toContain(SUPPORT_EMAIL);
    expect(text).not.toMatch(/contraseña de tu cuenta|Gumroad|licencia/i);
  });

  it('la privacidad lista los datos guardados y el borrado de imágenes', async () => {
    const { wrapper } = await mountWithApp(LegalView, { path: '/privacy', props: { doc: 'privacy' } });
    const text = wrapper.text();

    for (const fragment of ['código de suscripción', 'email de contacto', 'imágenes que generas cada día', 'ID de transacción de PayPal', 'identificador de dispositivo']) {
      expect(text).toContain(fragment);
    }
    expect(text).toContain('se borra al usarla');
    expect(text).toContain('Las imágenes generadas no se guardan en nuestros servidores');
    expect(text).toContain(PRIVACY_EMAIL);
  });

  it('la privacidad explica Clarity, qué recoge y que los campos de texto se enmascaran', async () => {
    const { wrapper } = await mountWithApp(LegalView, { path: '/privacy', props: { doc: 'privacy' } });
    const section = wrapper.findAll('section').find((s) => s.text().includes('Analítica (Microsoft Clarity)'))!;

    expect(section.text()).toContain('páginas que visitas, los clics');
    expect(section.text()).toContain('Todos los campos de texto');
    expect(section.text()).toContain('se enmascaran');
    expect(section.text()).toContain('no se carga en el panel de administración');
  });
});
