import { apiFetch } from './api.js';

export function getEvents() {
  return apiFetch('/events');
}

export function getEvent(id) {
  return apiFetch(`/events/${id}`);
}

export function registerForEvent(id, data) {
  return apiFetch(`/events/${id}/register`, {
    method: 'POST',
    body: { name: data.name, phone: data.phone, teamSize: data.teamSize }
  });
}

export function getRegistrationsByPhone(phone) {
  return apiFetch(`/registrations?phone=${encodeURIComponent(phone)}`);
}

export function getTicket(ticketId) {
  return apiFetch(`/tickets/${encodeURIComponent(ticketId)}`);
}
