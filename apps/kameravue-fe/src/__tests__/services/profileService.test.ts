/**
 * Unit Tests for profileService.ts (apiRequest<T> migration)
 *
 * Covers the regression risk specific to this migration: `uploadProfilePicture`
 * must still send its `FormData` body without a forced `application/json`
 * Content-Type, so the browser can set its own multipart boundary.
 */

import { uploadProfilePicture } from '../../services/profileService';

describe('profileService', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    localStorage.setItem('authToken', 'test-token');
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.resetAllMocks();
    localStorage.clear();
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

  describe('uploadProfilePicture', () => {
    it('sends a FormData body without forcing a JSON Content-Type', async () => {
      const fetchMock = mockFetchOnce({
        ok: true,
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ pictureUrl: '/uploads/profiles/user-1.jpg' }),
      });

      const file = new File(['data'], 'avatar.png', { type: 'image/png' });
      const result = await uploadProfilePicture(file);

      const [, options] = fetchMock.mock.calls[0];
      expect(options.body).toBeInstanceOf(FormData);
      expect(
        (options.headers as Record<string, string>)['Content-Type']
      ).toBeUndefined();
      expect(result.data).toEqual({
        pictureUrl: '/uploads/profiles/user-1.jpg',
      });
    });
  });
});
