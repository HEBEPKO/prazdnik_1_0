import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { showToast } from './toast.js';

describe('showToast', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('creates toast element and shows message', () => {
    showToast('Hello');
    const el = document.getElementById('toast');
    expect(el).toBeTruthy();
    expect(el.textContent).toBe('Hello');
  });

  it('updates existing toast on second call', () => {
    showToast('First');
    showToast('Second');
    const el = document.getElementById('toast');
    expect(el.textContent).toBe('Second');
  });

  it('hides toast after duration', () => {
    showToast('Test', 1000);
    const el = document.getElementById('toast');
    expect(el.style.display).toBe('block');
    vi.advanceTimersByTime(1000);
    expect(el.style.display).toBe('none');
  });
});
