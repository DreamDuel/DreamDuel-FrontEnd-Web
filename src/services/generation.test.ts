import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { API_URL } from '@/config';
import { downloadImage, generateImage, uploadReferenceImage } from './generation';

const fetchMock = vi.fn();

const jsonResponse = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const usage = { used: 1, limit: 20, resetsAt: '2026-12-09T00:00:00-05:00' };

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  fetchMock.mockReset();
});

describe('uploadReferenceImage', () => {
  it('sube el archivo en el campo file y devuelve el uploadId', async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, { uploadId: 'up-1' }));

    await expect(uploadReferenceImage(new File(['x'], 'ref.png', { type: 'image/png' }))).resolves.toBe('up-1');

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe(`${API_URL}/upload/image`);
    expect((init.body as FormData).get('file')).toBeInstanceOf(File);
  });
});

describe('generateImage', () => {
  it('envía el contrato de /generate y devuelve imagen y cupo', async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, { imageUrl: 'data:image/png;base64,AA', generationId: 'g1', usage }));

    const result = await generateImage({
      subscriptionCode: 'DD-AAAA-BBBB',
      sessionId: 's1',
      prompt: 'un dragón',
      negativePrompt: '  blurry ',
      referenceImageId: 'up-1'
    });

    expect(result.usage).toEqual(usage);
    expect(JSON.parse(fetchMock.mock.calls[0]![1].body)).toEqual({
      subscriptionCode: 'DD-AAAA-BBBB',
      sessionId: 's1',
      prompt: 'un dragón',
      negativePrompt: 'blurry',
      referenceImageId: 'up-1'
    });
  });

  it('omite el negative prompt vacío y la referencia ausente', async () => {
    fetchMock.mockResolvedValue(jsonResponse(200, { imageUrl: 'x', generationId: 'g', usage }));

    await generateImage({ subscriptionCode: 'DD-AAAA-BBBB', sessionId: 's', prompt: 'p', negativePrompt: ' ' });

    const body = JSON.parse(fetchMock.mock.calls[0]![1].body);
    expect(body).not.toHaveProperty('negativePrompt');
    expect(body).not.toHaveProperty('referenceImageId');
  });
});

describe('downloadImage', () => {
  it('descarga la data URL directamente, sin pasar por el backend', () => {
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    downloadImage('data:image/png;base64,AAAA', 'a.png');

    expect(fetchMock).not.toHaveBeenCalled();
    expect(click).toHaveBeenCalledOnce();
  });
});
