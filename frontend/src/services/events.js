import { apiFetch } from './api';

export function getEvents() {
  return apiFetch('/events');
}

export function getEvent(id) {
  return apiFetch(`/events/${id}`);
}

export function registerForEvent(id, token) {
  return apiFetch(`/events/${id}/register`, { method: 'POST', token });
}

export function cancelRegistration(id, token) {
  return apiFetch(`/events/${id}/cancel`, { method: 'POST', token });
}

export function getUserRegistrations(token) {
  return apiFetch('/user/registrations', { token });
}

