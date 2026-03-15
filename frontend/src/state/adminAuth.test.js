import { describe, it, expect, vi, beforeEach } from 'vitest';
import { adminAuthState, initAdminAuthState, setAdminAuth, logoutAdmin } from './adminAuth.js';

describe('adminAuth', () => {
  const storage = {};

  beforeEach(() => {
    vi.stubGlobal('localStorage', {
      getItem: (k) => storage[k] ?? null,
      setItem: (k, v) => { storage[k] = v; },
      removeItem: (k) => { delete storage[k]; }
    });
    Object.keys(storage).forEach(k => delete storage[k]);
    adminAuthState.token = null;
    adminAuthState.admin = null;
  });

  it('adminAuthState starts empty', () => {
    expect(adminAuthState.token).toBeNull();
    expect(adminAuthState.admin).toBeNull();
  });

  it('setAdminAuth sets token and admin', () => {
    setAdminAuth('token123', { adminId: 1, username: 'admin' });
    expect(adminAuthState.token).toBe('token123');
    expect(adminAuthState.admin).toEqual({ adminId: 1, username: 'admin' });
    expect(storage['adminToken']).toBe('token123');
  });

  it('setAdminAuth null clears state', () => {
    setAdminAuth('t', {});
    setAdminAuth(null, null);
    expect(adminAuthState.token).toBeNull();
    expect(adminAuthState.admin).toBeNull();
  });

  it('logoutAdmin clears auth', () => {
    setAdminAuth('t', {});
    logoutAdmin();
    expect(adminAuthState.token).toBeNull();
  });

  it('initAdminAuthState restores from localStorage', () => {
    storage['adminToken'] = 'saved';
    storage['adminData'] = JSON.stringify({ username: 'admin' });
    initAdminAuthState();
    expect(adminAuthState.token).toBe('saved');
    expect(adminAuthState.admin).toEqual({ username: 'admin' });
  });
});
