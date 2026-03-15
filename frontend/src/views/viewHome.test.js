import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHome } from './viewHome.js';

vi.mock('../services/events.js', () => ({ getEvents: vi.fn() }));
vi.mock('../ui/registerModal.js', () => ({ openRegisterModal: vi.fn() }));

import { getEvents } from '../services/events.js';

describe('viewHome', () => {
  let main;

  beforeEach(() => {
    main = document.createElement('main');
    document.body.innerHTML = '';
    document.body.appendChild(main);
    vi.clearAllMocks();
  });

  it('shows loading then events', async () => {
    vi.mocked(getEvents).mockResolvedValue([
      {
        id: 1,
        title: 'Quiz',
        dateTime: '2026-03-20T19:00:00',
        location: 'Minsk',
        price: 10,
        availableSeats: 20
      }
    ]);
    await renderHome(main);
    expect(main.textContent).toContain('Quiz');
    expect(main.textContent).toContain('Предстоящие квизы');
  });

  it('shows error on fetch failure', async () => {
    vi.mocked(getEvents).mockRejectedValue(new Error('Network error'));
    await renderHome(main);
    expect(main.textContent).toContain('Network error');
  });
});
