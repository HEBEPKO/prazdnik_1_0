import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  showLoading,
  showError,
  setMainContent,
  requireAdmin,
  buildTicketUrl
} from './viewHelpers.js';
import { adminAuthState } from '../state/adminAuth.js';

vi.mock('qrcode', () => ({
  default: { toCanvas: vi.fn((canvas, url, opts, cb) => cb?.(null)) }
}));

describe('viewHelpers', () => {
  let main;

  beforeEach(() => {
    main = document.createElement('main');
    adminAuthState.token = null;
    window.location.hash = '#/';
  });

  it('showLoading renders message', () => {
    showLoading(main, 'Ждём...');
    expect(main.textContent).toBe('Ждём...');
  });

  it('showError renders red message', () => {
    showError(main, 'Ошибка');
    expect(main.textContent).toBe('Ошибка');
    expect(main.querySelector('p').style.color).toBe('red');
  });

  it('setMainContent replaces content', () => {
    const div = document.createElement('div');
    div.textContent = 'content';
    setMainContent(main, div);
    expect(main.textContent).toBe('content');
    expect(main.contains(div)).toBe(true);
  });

  it('requireAdmin redirects when no token', () => {
    expect(requireAdmin()).toBe(false);
    expect(window.location.hash).toBe('#/admin/login');
  });

  it('requireAdmin passes when token exists', () => {
    adminAuthState.token = 'token';
    expect(requireAdmin()).toBe(true);
  });

  it('buildTicketUrl includes ticket id', () => {
    expect(buildTicketUrl('abc-123')).toContain('#/ticket/abc-123');
  });
});
