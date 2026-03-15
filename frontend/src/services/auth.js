import { apiFetch } from './api.js';

export function adminLogin(username, password) {
  return apiFetch('/admin/login', {
    method: 'POST',
    body: { username, password }
  });
}
