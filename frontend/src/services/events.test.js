import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getEvents, getEvent, registerForEvent, getRegistrationsByPhone, getTicket } from './events.js';
import * as api from './api.js';

vi.mock('./api.js');

describe('events service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getEvents calls apiFetch with /events', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue([{ id: 1 }]);
    await getEvents();
    expect(api.apiFetch).toHaveBeenCalledWith('/events');
  });

  it('getEvent calls apiFetch with event id', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue({ id: 1, title: 'Quiz' });
    await getEvent(5);
    expect(api.apiFetch).toHaveBeenCalledWith('/events/5');
  });

  it('registerForEvent sends POST with name, phone, teamSize', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue({ ticketId: 't1' });
    await registerForEvent(1, { name: 'Ivan', phone: '+375291234567', teamSize: 2 });
    expect(api.apiFetch).toHaveBeenCalledWith('/events/1/register', {
      method: 'POST',
      body: { name: 'Ivan', phone: '+375291234567', teamSize: 2 }
    });
  });

  it('getRegistrationsByPhone encodes phone', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue([]);
    await getRegistrationsByPhone('+375 29 123-45-67');
    expect(api.apiFetch).toHaveBeenCalledWith(expect.stringContaining('phone='));
  });

  it('getTicket calls apiFetch with ticketId', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue({ ticketId: 't1' });
    await getTicket('t1');
    expect(api.apiFetch).toHaveBeenCalledWith('/tickets/t1');
  });
});
