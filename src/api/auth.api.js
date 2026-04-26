import client from './client';
import { USE_MOCK_API } from '@/config/env';
import { MOCK_USERS_DB, MOCK_TOKEN } from './mocks/auth.mock';

// Helper — simulate async latency
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

/**
 * Authenticate a user with email + password.
 * @param {{ email: string, password: string }} credentials
 * @returns {{ token: string, user: object }}
 */
export async function login(credentials) {
  if (USE_MOCK_API) {
    await delay(600);
    const found = MOCK_USERS_DB.find(
      (u) => u.email === credentials.email && u.password === credentials.password
    );
    if (!found) throw new Error('Invalid email or password.');
    const { password: _, ...user } = found;
    return { token: MOCK_TOKEN, user };
  }
  const { data } = await client.post('/auth/login', credentials);
  return data;
}

/**
 * Register a new user.
 * @param {{ name: string, email: string, password: string }} payload
 */
export async function register(payload) {
  if (USE_MOCK_API) {
    await delay(700);
    const exists = MOCK_USERS_DB.find((u) => u.email === payload.email);
    if (exists) throw new Error('Email is already in use.');
    const newUser = {
      id: `u${Date.now()}`,
      role: 'user',
      status: 'active',
      avatar: null,
      createdAt: new Date().toISOString(),
      ...payload,
    };
    MOCK_USERS_DB.push(newUser);
    const { password: _, ...user } = newUser;
    return { token: MOCK_TOKEN, user };
  }
  const { data } = await client.post('/auth/register', payload);
  return data;
}

/**
 * Authenticate via Google OAuth token.
 * @param {string} googleToken
 */
export async function googleAuth(googleToken) {
  if (USE_MOCK_API) {
    await delay(800);
    // Simulate successful Google auth as a user
    const user = MOCK_USERS_DB[1];
    const { password: _, ...safeUser } = user;
    return { token: MOCK_TOKEN, user: safeUser };
  }
  const { data } = await client.post('/auth/google', { token: googleToken });
  return data;
}

/** Get the currently authenticated user profile. */
export async function getMe() {
  if (USE_MOCK_API) {
    await delay(300);
    const token = localStorage.getItem('authToken');
    if (!token) throw new Error('Unauthenticated.');
    const user = MOCK_USERS_DB[0];
    const { password: _, ...safeUser } = user;
    return safeUser;
  }
  const { data } = await client.get('/auth/me');
  return data;
}

/** Invalidate the current session. */
export async function logout() {
  if (USE_MOCK_API) {
    await delay(200);
    return { success: true };
  }
  const { data } = await client.post('/auth/logout');
  return data;
}
