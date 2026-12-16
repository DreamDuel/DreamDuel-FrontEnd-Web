import { computed, ref, shallowRef } from 'vue';
import type { LocationQuery } from 'vue-router';
import { PROMPT_MAX_LENGTH, PROMPT_MIN_LENGTH } from '@/config';
import { ApiError, isApiError } from '@/services/api';
import { generateImage, uploadReferenceImage } from '@/services/generation';
import type { GenerateResponse } from '@/services/types';
import { getSessionId } from '@/utils/session';

export interface GenerationResult {
  imageUrl: string;
  prompt: string;
  generationId: string;
  createdAt: string;
}

export interface UseImageGenerationOptions {
  /** Código de suscripción con el que se genera */
  getSubscriptionCode: () => string | null;
  /** Se llama tras cada generación correcta (p. ej. para actualizar el cupo) */
  onSuccess?: (response: GenerateResponse) => void;
  /** Se llama tras cada error de la API */
  onError?: (error: ApiError) => void;
}

const firstString = (value: LocationQuery[string] | undefined): string | undefined => {
  const raw = Array.isArray(value) ? value[0] : value;
  return typeof raw === 'string' ? raw : undefined;
};

/** Estado y acciones del generador de imágenes */
export function useImageGeneration(options: UseImageGenerationOptions) {
  const prompt = ref('');
  const negativePrompt = ref('');
  /** La imagen se guarda en memoria para volver a subirla en cada generación (el uploadId es de un solo uso) */
  const referenceFile = shallowRef<File | null>(null);
  const isGenerating = ref(false);
  const error = shallowRef<ApiError | null>(null);
  const result = shallowRef<GenerationResult | null>(null);

  const promptValid = computed(() => {
    const length = prompt.value.trim().length;
    return length >= PROMPT_MIN_LENGTH && prompt.value.length <= PROMPT_MAX_LENGTH;
  });

  /** Precarga el prompt y el negative prompt desde ?prompt= y ?negative= */
  function loadFromQuery(query: LocationQuery) {
    const fromQuery = firstString(query.prompt);
    const negativeFromQuery = firstString(query.negative);
    if (fromQuery) prompt.value = fromQuery.slice(0, PROMPT_MAX_LENGTH);
    if (negativeFromQuery) negativePrompt.value = negativeFromQuery.slice(0, PROMPT_MAX_LENGTH);
  }

  async function requestGeneration(subscriptionCode: string): Promise<GenerateResponse> {
    const file = referenceFile.value;
    const send = async () =>
      generateImage({
        subscriptionCode,
        sessionId: getSessionId(),
        prompt: prompt.value.trim(),
        negativePrompt: negativePrompt.value,
        referenceImageId: file ? await uploadReferenceImage(file) : undefined
      });

    try {
      return await send();
    } catch (err) {
      // La referencia caducó o ya se usó: se sube otra vez y se reintenta una sola vez
      if (file && isApiError(err, 'REFERENCE_IMAGE_NOT_FOUND')) return send();
      throw err;
    }
  }

  async function generate(): Promise<boolean> {
    if (isGenerating.value || !promptValid.value) return false;
    const subscriptionCode = options.getSubscriptionCode();
    if (!subscriptionCode) {
      error.value = new ApiError(0, 'SUBSCRIPTION_NOT_FOUND', 'Missing subscription code');
      return false;
    }

    isGenerating.value = true;
    error.value = null;
    try {
      const response = await requestGeneration(subscriptionCode);
      result.value = {
        imageUrl: response.imageUrl,
        prompt: prompt.value.trim(),
        generationId: response.generationId,
        createdAt: new Date().toISOString()
      };
      options.onSuccess?.(response);
      return true;
    } catch (err) {
      const apiError = err instanceof ApiError ? err : new ApiError(0, 'UNKNOWN', String(err));
      error.value = apiError;
      options.onError?.(apiError);
      return false;
    } finally {
      isGenerating.value = false;
    }
  }

  /** Error de validación del lado del cliente (p. ej. archivo no válido) */
  function setClientError(code: string) {
    error.value = new ApiError(0, code, code);
  }

  function clearError() {
    error.value = null;
  }

  /** Cierra el resultado y deja el formulario listo para otra imagen */
  function reset() {
    result.value = null;
    prompt.value = '';
    negativePrompt.value = '';
    referenceFile.value = null;
  }

  return {
    prompt,
    negativePrompt,
    referenceFile,
    isGenerating,
    error,
    result,
    promptValid,
    loadFromQuery,
    generate,
    setClientError,
    clearError,
    reset
  };
}
