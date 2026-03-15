import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { apiFetch } from './api.js';

describe('apiFetch', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('GET request returns JSON', async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ id: 1, title: 'test' })
    });

    const result = await apiFetch('/events');
    expect(result).toEqual({ id: 1, title: 'test' });
    expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('/api/events'), {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: undefined
    });
  });

  it('adds Authorization header when token provided', async () => {
    global.fetch.mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve({}) });
    await apiFetch('/admin/events', { token: 'abc123' });
    expect(global.fetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'Bearer abc123' })
      })
    );
  });

  it('POST with body sends JSON', async () => {
    global.fetch.mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve({}) });
    await apiFetch('/events/1/register', {
      method: 'POST',
      body: { name: 'Ivan', phone: '+375291234567', teamSize: 2 }
    });
    expect(global.fetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ name: 'Ivan', phone: '+375291234567', teamSize: 2 })
      })
    );
  });

  it('throws on non-ok response with status', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: () => Promise.resolve({ error: 'Not found' })
    });
    await expect(apiFetch('/events/999')).rejects.toThrow('Not found');
  });

  it('dispatches auth:unauthorized on 401 with token', async () => {
    const dispatched = [];
    window.addEventListener('auth:unauthorized', () => dispatched.push({}));
    global.fetch.mockResolvedValue({
      ok: false,
      status: 401,
      json: () => Promise.resolve({ error: 'Unauthorized' })
    });
    await expect(apiFetch('/admin/events', { token: 'bad' })).rejects.toThrow();
    expect(dispatched).toHaveLength(1);
  });

  it('204 returns null', async () => {
    global.fetch.mockResolvedValue({ ok: true, status: 204 });
    const result = await apiFetch('/some-delete');
    expect(result).toBeNull();
  });
});
