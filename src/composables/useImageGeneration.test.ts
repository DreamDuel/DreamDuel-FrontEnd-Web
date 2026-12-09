import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError } from '@/services/api';
import { generateImage, uploadReferenceImage } from '@/services/generation';
import { useImageGeneration } from './useImageGeneration';

vi.mock('@/services/generation', () => ({
  uploadReferenceImage: vi.fn(),
  generateImage: vi.fn(),
  downloadImage: vi.fn()
}));

const usage = { used: 3, limit: 20, resetsAt: '2026-12-09T05:00:00Z' };
const okResponse = { imageUrl: 'data:image/png;base64,AA', generationId: 'g1', usage };

const uploadSpy = vi.mocked(uploadReferenceImage);
const generateSpy = vi.mocked(generateImage);

beforeEach(() => {
  localStorage.clear();
  let n = 0;
  uploadSpy.mockReset().mockImplementation(async () => `up-${++n}`);
  generateSpy.mockReset().mockResolvedValue(okResponse);
});

const setup = (code: string | null = 'DD-AAAA-BBBB') => {
  const onSuccess = vi.fn();
  const gen = useImageGeneration({ getSubscriptionCode: () => code, onSuccess });
  return { gen, onSuccess };
};

describe('useImageGeneration', () => {
  it('genera, guarda el resultado y avisa con el cupo nuevo', async () => {
    const { gen, onSuccess } = setup();
    gen.prompt.value = 'un dragón de cristal';

    await expect(gen.generate()).resolves.toBe(true);

    expect(gen.result.value).toMatchObject({ imageUrl: okResponse.imageUrl, prompt: 'un dragón de cristal' });
    expect(onSuccess).toHaveBeenCalledWith(okResponse);
    expect(generateSpy.mock.calls[0]![0]).toMatchObject({ subscriptionCode: 'DD-AAAA-BBBB', prompt: 'un dragón de cristal' });
  });

  it('no genera con un prompt demasiado corto o sin código', async () => {
    const { gen } = setup();
    gen.prompt.value = 'ab';
    await expect(gen.generate()).resolves.toBe(false);
    expect(generateSpy).not.toHaveBeenCalled();

    const noCode = setup(null).gen;
    noCode.prompt.value = 'un prompt válido';
    await noCode.generate();
    expect(noCode.error.value?.code).toBe('SUBSCRIPTION_NOT_FOUND');
  });

  it('vuelve a subir la referencia en cada generación (el uploadId es de un solo uso)', async () => {
    const { gen } = setup();
    gen.prompt.value = 'retrato de una arquera';
    gen.referenceFile.value = new File(['x'], 'ref.png', { type: 'image/png' });

    await gen.generate();
    await gen.generate();

    expect(uploadSpy).toHaveBeenCalledTimes(2);
    expect(generateSpy.mock.calls[0]![0].referenceImageId).toBe('up-1');
    expect(generateSpy.mock.calls[1]![0].referenceImageId).toBe('up-2');
  });

  it('re-sube y reintenta una vez si la referencia caducó', async () => {
    const { gen } = setup();
    gen.prompt.value = 'retrato de una arquera';
    gen.referenceFile.value = new File(['x'], 'ref.png', { type: 'image/png' });
    generateSpy.mockRejectedValueOnce(new ApiError(404, 'REFERENCE_IMAGE_NOT_FOUND', 'gone'));

    await expect(gen.generate()).resolves.toBe(true);

    expect(uploadSpy).toHaveBeenCalledTimes(2);
    expect(generateSpy).toHaveBeenCalledTimes(2);
  });

  it('guarda el error de la API y conserva el formulario para reintentar', async () => {
    const { gen } = setup();
    gen.prompt.value = 'castillo en las nubes';
    generateSpy.mockRejectedValueOnce(new ApiError(502, 'GENERATION_FAILED', 'Modal down'));

    await expect(gen.generate()).resolves.toBe(false);

    expect(gen.error.value?.code).toBe('GENERATION_FAILED');
    expect(gen.prompt.value).toBe('castillo en las nubes');
    expect(gen.isGenerating.value).toBe(false);
  });

  it('lee ?prompt= y ?negative= recortados a 1000 caracteres', () => {
    const { gen } = setup();
    gen.loadFromQuery({ prompt: 'a'.repeat(1200), negative: ['blurry', 'x'] });

    expect(gen.prompt.value).toHaveLength(1000);
    expect(gen.negativePrompt.value).toBe('blurry');
  });
});
