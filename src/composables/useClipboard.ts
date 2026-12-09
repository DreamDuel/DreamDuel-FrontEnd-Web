import { onScopeDispose, ref } from 'vue';

/** Copia texto al portapapeles y deja `copied` en true un par de segundos */
export function useClipboard(resetMs = 2000) {
  const copied = ref(false);
  const failed = ref(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function writeText(text: string) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // Respaldo para navegadores sin la API del portapapeles (o fuera de HTTPS)
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    if (!ok) throw new Error('copy failed');
  }

  async function copy(text: string): Promise<boolean> {
    clearTimeout(timer);
    try {
      await writeText(text);
      copied.value = true;
      failed.value = false;
    } catch {
      copied.value = false;
      failed.value = true;
    }
    timer = setTimeout(() => {
      copied.value = false;
      failed.value = false;
    }, resetMs);
    return copied.value;
  }

  onScopeDispose(() => clearTimeout(timer));

  return { copied, failed, copy };
}
