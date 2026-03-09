import { apiFetch } from './api';

export function adminGetEvents(token) {
  return apiFetch('/admin/events', { token });
}

export function adminGetEvent(id, token) {
  return apiFetch(`/admin/events/${id}`, { token });
}

export function adminGetRegistrations(eventId, token) {
  return apiFetch(`/admin/events/${eventId}/registrations`, { token });
}

export function adminDeleteEvent(id, token) {
  return apiFetch(`/admin/events/${id}`, { method: 'DELETE', token });
}

export async function adminCreateOrUpdateEvent({ id, data, image, token }) {
  const form = new FormData();
  form.append('data', new Blob([JSON.stringify(data)], { type: 'application/json' }));
  if (image) form.append('image', image);

  const url = id ? `/admin/events/${id}` : '/admin/events';
  const method = id ? 'PUT' : 'POST';

  return apiFetch(url, { method, body: form, token });
}

