const ADMIN_TOKEN_KEY = 'adminToken';
const ADMIN_DATA_KEY = 'adminData';

export const adminAuthState = {
  token: null,
  admin: null
};

export function initAdminAuthState() {
  try {
    adminAuthState.token = localStorage.getItem(ADMIN_TOKEN_KEY);
    const raw = localStorage.getItem(ADMIN_DATA_KEY);
    adminAuthState.admin = raw ? JSON.parse(raw) : null;
  } catch {
    adminAuthState.token = null;
    adminAuthState.admin = null;
  }
}

export function setAdminAuth(token, admin) {
  adminAuthState.token = token;
  adminAuthState.admin = admin;
  try {
    if (token) {
      localStorage.setItem(ADMIN_TOKEN_KEY, token);
      localStorage.setItem(ADMIN_DATA_KEY, JSON.stringify(admin));
    } else {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      localStorage.removeItem(ADMIN_DATA_KEY);
    }
  } catch {
    // ignore
  }
}

export function logoutAdmin() {
  setAdminAuth(null, null);
}

