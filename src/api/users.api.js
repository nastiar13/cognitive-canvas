import client from './client';
import { USE_MOCK_API } from '@/config/env';
import { MOCK_USERS_MANAGEMENT } from './mocks/users.mock';

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));
let users = [...MOCK_USERS_MANAGEMENT];

/** Get all users on the platform. */
export async function getUsers() {
  if (USE_MOCK_API) {
    await delay(400);
    return [...users];
  }
  const { data } = await client.get('/users');
  return data;
}

/** Update a user (role, status, name). */
export async function updateUser(id, updates) {
  if (USE_MOCK_API) {
    await delay(450);
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) throw new Error('User not found.');
    users[idx] = { ...users[idx], ...updates };
    return users[idx];
  }
  const { data } = await client.put(`/users/${id}`, updates);
  return data;
}

/** Delete a user account. */
export async function deleteUser(id) {
  if (USE_MOCK_API) {
    await delay(350);
    users = users.filter((u) => u.id !== id);
    return { success: true };
  }
  const { data } = await client.delete(`/users/${id}`);
  return data;
}
