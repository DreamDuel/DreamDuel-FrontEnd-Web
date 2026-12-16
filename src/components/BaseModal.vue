<script lang="ts">
// Pila de modales abiertos: solo el de arriba responde a Escape y al Tab
const openStack: symbol[] = [];
let scrollLocks = 0;
let previousOverflow = '';

function lockScroll() {
  if (scrollLocks++ === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
}

function unlockScroll() {
  if (scrollLocks > 0 && --scrollLocks === 0) document.body.style.overflow = previousOverflow;
}

const FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
</script>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useId, watch } from 'vue';

const props = withDefaults(
  defineProps<{
    open: boolean;
    /** alertdialog para errores y confirmaciones */
    role?: 'dialog' | 'alertdialog';
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    /** Clases del fondo (overlay) */
    overlayClass?: string;
    /** Clases del panel */
    panelClass?: string;
    /** id del elemento que describe el modal (aria-describedby) */
    describedby?: string;
  }>(),
  {
    role: 'dialog',
    closeOnBackdrop: true,
    closeOnEscape: true,
    overlayClass: 'bg-black/90 backdrop-blur-sm',
    panelClass: 'bg-background-card rounded-2xl p-6 max-w-md w-full border border-white/10 shadow-2xl',
    describedby: undefined
  }
);

const emit = defineEmits<{ close: [] }>();

const titleId = useId();
const panel = ref<HTMLElement | null>(null);
const token = Symbol('modal');
let restoreFocus: HTMLElement | null = null;
let active = false;

const isTop = () => openStack[openStack.length - 1] === token;

const focusables = () =>
  panel.value ? Array.from(panel.value.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => !el.hasAttribute('inert')) : [];

function onKeydown(event: KeyboardEvent) {
  if (!isTop()) return;
  if (event.key === 'Escape' && props.closeOnEscape) {
    event.stopPropagation();
    emit('close');
    return;
  }
  if (event.key !== 'Tab') return;

  const items = focusables();
  if (items.length === 0) {
    event.preventDefault();
    panel.value?.focus();
    return;
  }
  const first = items[0]!;
  const last = items[items.length - 1]!;
  const current = document.activeElement;
  if (event.shiftKey && (current === first || !panel.value?.contains(current))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (current === last || !panel.value?.contains(current))) {
    event.preventDefault();
    first.focus();
  }
}

async function activate() {
  if (active) return;
  active = true;
  restoreFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  openStack.push(token);
  lockScroll();
  document.addEventListener('keydown', onKeydown);
  await nextTick();
  const autofocus = panel.value?.querySelector<HTMLElement>('[data-autofocus]');
  (autofocus ?? focusables()[0] ?? panel.value)?.focus();
}

function deactivate() {
  if (!active) return;
  active = false;
  const index = openStack.indexOf(token);
  if (index !== -1) openStack.splice(index, 1);
  unlockScroll();
  document.removeEventListener('keydown', onKeydown);
  if (restoreFocus?.isConnected) restoreFocus.focus();
  restoreFocus = null;
}

watch(
  () => props.open,
  (open) => (open ? activate() : deactivate()),
  { immediate: true }
);

onBeforeUnmount(deactivate);

function onBackdrop(event: MouseEvent) {
  if (props.closeOnBackdrop && event.target === event.currentTarget) emit('close');
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4"
        :class="overlayClass"
        @click="onBackdrop"
      >
        <div
          ref="panel"
          :role="role"
          aria-modal="true"
          :aria-labelledby="titleId"
          :aria-describedby="describedby"
          tabindex="-1"
          class="relative outline-none"
          :class="panelClass"
        >
          <slot :titleId="titleId" :close="() => emit('close')" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from > div,
.modal-leave-to > div {
  transform: scale(0.95);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .modal-enter-active,
  .modal-leave-active,
  .modal-enter-active > div,
  .modal-leave-active > div {
    transition: none;
  }
}
</style>
