import * as authApi from '@/api/auth.api';

const TOKEN_KEY = 'authToken';
const USER_KEY  = 'authUser';

// ─── Token helpers ────────────────────────────────────────────────────────────
export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}
export function setStoredToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}
export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}
export function setStoredUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}
export function clearStorage() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

// ─── Auth actions ─────────────────────────────────────────────────────────────
export async function login(credentials) {
  const { token, user } = await authApi.login(credentials);
  setStoredToken(token);
  setStoredUser(user);
  return user;
}

export async function register(payload) {
  const { token, user } = await authApi.register(payload);
  setStoredToken(token);
  setStoredUser(user);
  return user;
}

export async function googleAuth(googleToken) {
  const { token, user } = await authApi.googleAuth(googleToken);
  setStoredToken(token);
  setStoredUser(user);
  return user;
}

export async function logout() {
  try { await authApi.logout(); } catch (_) { /* ignore */ }
  clearStorage();
}

export async function fetchCurrentUser() {
  return authApi.getMe();
}
