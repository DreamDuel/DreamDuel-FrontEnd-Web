import { computed, shallowRef } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { GALLERY_ITEMS, isGalleryCategory, type GalleryCategory, type GalleryItem } from '@/data/gallery';

/** Filtro de la galería guardado en ?cat= y el ítem abierto en el lightbox */
export function useGalleryFilter() {
  const route = useRoute();
  const router = useRouter();

  const category = computed<GalleryCategory | null>(() => {
    const value = route.query.cat;
    return isGalleryCategory(value) ? value : null;
  });

  const items = computed(() => (category.value ? GALLERY_ITEMS.filter((item) => item.category === category.value) : GALLERY_ITEMS));

  function setCategory(next: GalleryCategory | null) {
    const query = { ...route.query };
    if (next) query.cat = next;
    else delete query.cat;
    void router.replace({ query });
  }

  const selected = shallowRef<GalleryItem | null>(null);

  return { category, items, setCategory, selected };
}
