<script setup lang="ts">
import { ref, watch } from 'vue';
import { GALLERY_IMAGE_HEIGHT, GALLERY_IMAGE_WIDTH } from '@/data/gallery';

const props = withDefaults(defineProps<{ src: string; alt: string; eager?: boolean }>(), { eager: false });

// Si la imagen aún no existe (o falla al cargar) se muestra el placeholder animado
const failed = ref(false);
watch(
  () => props.src,
  () => (failed.value = false)
);
</script>

<template>
  <div
    v-if="failed"
    role="img"
    :aria-label="alt"
    class="w-full h-full bg-gradient-to-br from-background-elevated to-background-deep animate-pulse motion-reduce:animate-none flex items-center justify-center relative"
    data-testid="gallery-placeholder"
  >
    <div class="w-12 h-12 rounded-full bg-white/5" aria-hidden="true"></div>
  </div>
  <img
    v-else
    :src="src"
    :alt="alt"
    :width="GALLERY_IMAGE_WIDTH"
    :height="GALLERY_IMAGE_HEIGHT"
    :loading="eager ? 'eager' : 'lazy'"
    decoding="async"
    class="w-full h-full object-cover"
    @error="failed = true"
  />
</template>
