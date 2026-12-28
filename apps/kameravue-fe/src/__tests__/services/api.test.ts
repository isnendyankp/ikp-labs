/**
 * Unit Tests for apiRequest<T> (services/api.ts)
 *
 * Covers the two header/parsing paths apiRequest<T> must support:
 * - JSON body requests (default Content-Type forced, response JSON-parsed)
 * - FormData body requests (Content-Type left for the browser to set, so a
 *   caller-supplied multipart boundary is never clobbered)
 */

import { apiRequest } from '../../services/api';

describe('apiRequest', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.resetAllMocks();
  });

  function mockFetchOnce(response: {
    ok: boolean;
    status: number;
    statusText?: string;
    contentType?: string | null;
    body?: string;
  }) {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: response.ok,
      status: response.status,
      statusText: response.statusText ?? '',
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

  describe('JSON body path', () => {
    it('forces application/json Content-Type when no FormData body is given', async () => {
      const fetchMock = mockFetchOnce({
        ok: true,
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      });

      await apiRequest('/api/test', {
        method: 'POST',
        body: JSON.stringify({ foo: 'bar' }),
      });

      const [, options] = fetchMock.mock.calls[0];
      expect((options.headers as Record<string, string>)['Content-Type']).toBe(
        'application/json'
      );
    });

    it('parses a JSON response body and returns it as data on success', async () => {
      mockFetchOnce({
        ok: true,
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, value: 42 }),
      });

      const result = await apiRequest<{ success: boolean; value: number }>(
        '/api/test'
      );

      expect(result.status).toBe(200);
      expect(result.data).toEqual({ success: true, value: 42 });
    });

    it('resolves with undefined data on an empty-body success response (e.g. 204)', async () => {
      mockFetchOnce({ ok: true, status: 204, body: '' });

      const result = await apiRequest('/api/test', { method: 'DELETE' });

      expect(result.status).toBe(204);
      expect(result.data).toBeUndefined();
      expect(result.error).toBeUndefined();
    });

    it('returns a NETWORK_ERROR when the body is non-empty but not JSON', async () => {
      mockFetchOnce({
        ok: true,
        status: 200,
        contentType: 'text/html',
        body: '<html>not json</html>',
      });

      const result = await apiRequest('/api/test');

      expect(result.status).toBe(0);
      expect(result.error?.errorCode).toBe('NETWORK_ERROR');
    });

    it('returns the parsed JSON error body on a non-ok response', async () => {
      mockFetchOnce({
        ok: false,
        status: 400,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Bad input', errorCode: 'BAD_INPUT' }),
      });

      const result = await apiRequest('/api/test');

      expect(result.status).toBe(400);
      expect(result.error).toEqual({
        message: 'Bad input',
        errorCode: 'BAD_INPUT',
      });
    });
  });

  describe('FormData body path', () => {
    it('does not force a Content-Type header when the body is FormData', async () => {
      const fetchMock = mockFetchOnce({ ok: true, status: 201, body: '' });

      const formData = new FormData();
      formData.append('file', new Blob(['data']), 'photo.png');

      await apiRequest('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const [, options] = fetchMock.mock.calls[0];
      expect(
        (options.headers as Record<string, string>)['Content-Type']
      ).toBeUndefined();
    });

    it('still sends Accept: application/json for a FormData request', async () => {
      const fetchMock = mockFetchOnce({ ok: true, status: 201, body: '' });

      await apiRequest('/api/upload', {
        method: 'POST',
        body: new FormData(),
      });

      const [, options] = fetchMock.mock.calls[0];
      expect((options.headers as Record<string, string>)['Accept']).toBe(
        'application/json'
      );
    });

    it('does not override a caller-supplied Content-Type for a FormData request', async () => {
      const fetchMock = mockFetchOnce({ ok: true, status: 201, body: '' });

      await apiRequest('/api/upload', {
        method: 'POST',
        body: new FormData(),
        headers: { 'X-Custom': 'value' },
      });

      const [, options] = fetchMock.mock.calls[0];
      expect((options.headers as Record<string, string>)['X-Custom']).toBe(
        'value'
      );
    });
  });

  describe('network failure', () => {
    it('returns a NETWORK_ERROR when fetch itself rejects', async () => {
      global.fetch = jest
        .fn()
        .mockRejectedValue(
          new Error('connection refused')
        ) as unknown as typeof fetch;

      const result = await apiRequest('/api/test');

      expect(result.status).toBe(0);
      expect(result.error?.errorCode).toBe('NETWORK_ERROR');
      expect(result.error?.message).toBe('connection refused');
    });
  });
});
