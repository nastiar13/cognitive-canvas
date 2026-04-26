// Mock fixture data for auth
export const MOCK_USERS_DB = [
  {
    id: 'u1',
    name: 'Alice Admin',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
    avatar: null,
    status: 'active',
    createdAt: '2024-01-10T09:00:00Z',
  },
  {
    id: 'u2',
    name: 'Bob User',
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
    avatar: null,
    status: 'active',
    createdAt: '2024-02-15T11:30:00Z',
  },
  {
    id: 'u3',
    name: 'Carol Inactive',
    email: 'carol@example.com',
    password: 'carol123',
    role: 'user',
    avatar: null,
    status: 'inactive',
    createdAt: '2024-03-01T08:00:00Z',
  },
];

export const MOCK_TOKEN = 'mock-jwt-token-xyz';
