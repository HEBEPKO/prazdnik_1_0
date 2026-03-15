import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderTicket } from './viewTicket.js';

vi.mock('../services/events.js', () => ({ getTicket: vi.fn() }));

import { getTicket } from '../services/events.js';

describe('viewTicket', () => {
  let main;

  beforeEach(() => {
    main = document.createElement('main');
    document.body.innerHTML = '';
    document.body.appendChild(main);
    vi.clearAllMocks();
  });

  it('renders ticket data', async () => {
    vi.mocked(getTicket).mockResolvedValue({
      eventTitle: 'Quiz',
      eventDateTime: '2026-03-20T19:00:00',
      eventLocation: 'Minsk',
      eventPrice: 15,
      participantName: 'Ivan',
      teamSize: 2,
      ticketId: 't1'
    });
    await renderTicket(main, 't1');
    expect(main.textContent).toContain('Quiz');
    expect(main.textContent).toContain('Ivan');
    expect(main.textContent).toContain('2');
  });

  it('shows error when ticket not found', async () => {
    vi.mocked(getTicket).mockRejectedValue(new Error('Билет не найден'));
    await renderTicket(main, 'bad');
    expect(main.textContent).toMatch(/Билет не найден|не найден/);
  });
});
