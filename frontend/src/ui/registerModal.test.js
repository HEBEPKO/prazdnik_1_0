import { describe, it, expect, vi, beforeEach } from 'vitest';
import { openRegisterModal, closeRegisterModal } from './registerModal.js';

vi.mock('../services/events.js', () => ({ registerForEvent: vi.fn() }));
vi.mock('./toast.js', () => ({ showToast: vi.fn() }));
vi.mock('../views/router.js', () => ({ navigate: vi.fn() }));
vi.mock('qrcode', () => ({ default: { toCanvas: vi.fn((canvas, url, opts, cb) => cb?.(null)) } }));

import { registerForEvent } from '../services/events.js';

describe('registerModal', () => {
  const event = { id: 1, title: 'Quiz' };

  beforeEach(() => {
    vi.clearAllMocks();
    closeRegisterModal();
  });

  it('openRegisterModal renders form with event title', () => {
    openRegisterModal(event);
    expect(document.body.textContent).toContain('Запись на "Quiz"');
    expect(document.querySelector('input[name="name"]')).toBeTruthy();
    expect(document.querySelector('input[name="phone"]')).toBeTruthy();
    expect(document.querySelector('input[name="teamSize"]')).toBeTruthy();
  });

  it('closeRegisterModal hides modal', () => {
    openRegisterModal(event);
    closeRegisterModal();
    const backdrop = document.querySelector('.modal-backdrop');
    expect(backdrop).toBeTruthy();
    expect(backdrop.style.display).toBe('none');
  });

  it('form has required fields for registration', () => {
    openRegisterModal(event);
    const form = document.querySelector('.modal-backdrop form');
    expect(form).toBeTruthy();
    expect(form.elements.name).toBeTruthy();
    expect(form.elements.phone).toBeTruthy();
    expect(form.elements.teamSize).toBeTruthy();
  });
});
