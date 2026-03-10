const USER_TOKEN_KEY = 'userToken';
const USER_DATA_KEY = 'userData';

export const authState = {
  token: null,
  user: null
};

export function initAuthState() {
  try {
    authState.token = localStorage.getItem(USER_TOKEN_KEY);
    const raw = localStorage.getItem(USER_DATA_KEY);
    authState.user = raw ? JSON.parse(raw) : null;
  } catch {
    authState.token = null;
    authState.user = null;
  }
}

export function setUserAuth(token, user) {
  authState.token = token;
  authState.user = user;
  try {
    if (token) {
      localStorage.setItem(USER_TOKEN_KEY, token);
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_TOKEN_KEY);
      localStorage.removeItem(USER_DATA_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function logoutUser() {
  setUserAuth(null, null);
}

