import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  adminGetEvents,
  adminGetEvent,
  adminGetRegistrations,
  adminDeleteEvent,
  adminCreateOrUpdateEvent
} from './admin.js';
import * as api from './api.js';

vi.mock('./api.js');

describe('admin service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('adminGetEvents passes token', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue([]);
    await adminGetEvents('token123');
    expect(api.apiFetch).toHaveBeenCalledWith('/admin/events', { token: 'token123' });
  });

  it('adminGetEvent passes id and token', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue({ id: 1 });
    await adminGetEvent(1, 'token');
    expect(api.apiFetch).toHaveBeenCalledWith('/admin/events/1', { token: 'token' });
  });

  it('adminGetRegistrations passes eventId and token', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue([]);
    await adminGetRegistrations(5, 'token');
    expect(api.apiFetch).toHaveBeenCalledWith('/admin/events/5/registrations', { token: 'token' });
  });

  it('adminDeleteEvent sends DELETE', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue(null);
    await adminDeleteEvent(3, 'token');
    expect(api.apiFetch).toHaveBeenCalledWith('/admin/events/3', {
      method: 'DELETE',
      token: 'token'
    });
  });

  it('adminCreateOrUpdateEvent creates with POST when no id', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue({ id: 1 });
    await adminCreateOrUpdateEvent({
      data: { title: 'Quiz', dateTime: '2024-01-01', location: 'Minsk', price: 10, totalSeats: 20 },
      token: 't'
    });
    expect(api.apiFetch).toHaveBeenCalledWith('/admin/events', expect.objectContaining({
      method: 'POST',
      token: 't'
    }));
  });

  it('adminCreateOrUpdateEvent updates with PUT when id', async () => {
    vi.mocked(api.apiFetch).mockResolvedValue({ id: 1 });
    await adminCreateOrUpdateEvent({
      id: 1,
      data: { title: 'Quiz', dateTime: '2024-01-01', location: 'Minsk', price: 10, totalSeats: 20 },
      token: 't'
    });
    expect(api.apiFetch).toHaveBeenCalledWith('/admin/events/1', expect.objectContaining({
      method: 'PUT',
      token: 't'
    }));
  });
});
