import { onScopeDispose, watch, type Ref } from 'vue';

function onBeforeUnload(event: BeforeUnloadEvent) {
  event.preventDefault();
  // Navegadores antiguos necesitan returnValue para mostrar el aviso
  event.returnValue = '';
}

/** Avisa antes de cerrar o recargar la pestaña, solo mientras `active` sea true */
export function useBeforeUnload(active: Ref<boolean>) {
  const stop = watch(
    active,
    (on) => {
      if (on) window.addEventListener('beforeunload', onBeforeUnload);
      else window.removeEventListener('beforeunload', onBeforeUnload);
    },
    { immediate: true }
  );

  onScopeDispose(() => {
    stop();
    window.removeEventListener('beforeunload', onBeforeUnload);
  });
}
