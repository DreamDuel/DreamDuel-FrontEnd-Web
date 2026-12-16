import { apiRequest } from './api';
import type { GenerateRequest, GenerateResponse, UploadResponse } from './types';

/**
 * Sube la imagen de referencia y devuelve su uploadId.
 * El uploadId es de un solo uso: el backend borra la imagen al terminar cada generación.
 */
export async function uploadReferenceImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  const data = await apiRequest<UploadResponse>('/upload/image', { method: 'POST', formData });
  return data.uploadId;
}

/** Genera una imagen. Devuelve la imagen como data URL y el cupo actualizado */
export function generateImage(request: GenerateRequest): Promise<GenerateResponse> {
  const body: GenerateRequest = {
    subscriptionCode: request.subscriptionCode,
    sessionId: request.sessionId,
    prompt: request.prompt
  };
  if (request.negativePrompt?.trim()) body.negativePrompt = request.negativePrompt.trim();
  if (request.referenceImageId) body.referenceImageId = request.referenceImageId;
  return apiRequest<GenerateResponse>('/generate', { method: 'POST', body });
}

/** Descarga la imagen generada (data URL) directamente, sin pasar por el backend */
export function downloadImage(imageUrl: string, filename = `dreamduel-${Date.now()}.png`): void {
  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
}
