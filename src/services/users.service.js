import * as usersApi from '@/api/users.api';

export async function fetchUsers() {
  return usersApi.getUsers();
}

export async function saveUser(id, updates) {
  return usersApi.updateUser(id, updates);
}

export async function removeUser(id) {
  return usersApi.deleteUser(id);
}
