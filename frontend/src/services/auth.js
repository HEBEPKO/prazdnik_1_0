import { apiFetch } from './api';

export function sendCode(phoneNumber) {
  return apiFetch('/auth/send-code', {
    method: 'POST',
    body: { phoneNumber }
  });
}

export function verifyCode(phoneNumber, code, name) {
  return apiFetch('/auth/verify-code', {
    method: 'POST',
    body: { phoneNumber, code, name }
  });
}

export function adminLogin(username, password) {
  return apiFetch('/admin/login', {
    method: 'POST',
    body: { username, password }
  });
}

