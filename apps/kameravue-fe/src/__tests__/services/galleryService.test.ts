/**
 * Unit Tests for galleryService.ts (apiRequest<T> migration)
 *
 * Covers the two behaviors that are easy to regress when routing through the
 * shared `apiRequest<T>`:
 * - `uploadPhoto` must still send its `FormData` body without a forced
 *   `application/json` Content-Type (the browser needs to set its own
 *   multipart boundary)
 * - `deletePhoto` must still resolve with a truthy `data` on its 204 No
 *   Content success response, since callers (e.g. the photo detail page)
 *   branch on `if (response.data)` to show the success state
 */

import { uploadPhoto, deletePhoto } from '../../services/galleryService';

describe('galleryService', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.resetAllMocks();
  });

  function mockFetchOnce(response: {
    ok: boolean;
    status: number;
    contentType?: string | null;
    body?: string;
  }) {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: response.ok,
      status: response.status,
      statusText: '',
      headers: {
        get: (name: string) =>
          name.toLowerCase() === 'content-type'
            ? (response.contentType ?? null)
            : null,
      },
      text: async () => response.body ?? '',
    });
    global.fetch = fetchMock as unknown as typeof fetch;
    return fetchMock;
  }

  describe('uploadPhoto', () => {
    it('sends a FormData body without forcing a JSON Content-Type', async () => {
      const fetchMock = mockFetchOnce({
        ok: true,
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ id: 1 }),
      });

      const file = new File(['data'], 'photo.png', { type: 'image/png' });
      await uploadPhoto(file, 'title', 'description', true);

      const [, options] = fetchMock.mock.calls[0];
      expect(options.body).toBeInstanceOf(FormData);
      expect(
        (options.headers as Record<string, string>)['Content-Type']
      ).toBeUndefined();
    });
  });

  describe('deletePhoto', () => {
    it('resolves with a truthy data object on a 204 No Content success', async () => {
      mockFetchOnce({ ok: true, status: 204, body: '' });

      const result = await deletePhoto(1);

      expect(result.status).toBe(204);
      expect(result.data).toBeTruthy();
      expect(result.error).toBeUndefined();
    });

    it('returns the error on a non-ok response', async () => {
      mockFetchOnce({
        ok: false,
        status: 404,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Not found', errorCode: 'NOT_FOUND' }),
      });

      const result = await deletePhoto(1);

      expect(result.status).toBe(404);
      expect(result.data).toBeUndefined();
      expect(result.error).toEqual({
        message: 'Not found',
        errorCode: 'NOT_FOUND',
      });
    });
  });
});
