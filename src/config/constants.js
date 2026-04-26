// ─── Routes ───────────────────────────────────────────────────────────────────
export const ROUTES = {
  SIGN_IN:  '/sign-in',
  SIGN_UP:  '/sign-up',
  CHAT:     '/chat',
  CATALOG:  '/catalog',
  USERS:    '/users',
};

// ─── Roles ────────────────────────────────────────────────────────────────────
export const ROLES = {
  ADMIN: 'admin',
  USER:  'user',
};

// ─── Product sync status ──────────────────────────────────────────────────────
export const SYNC_STATUS = {
  SYNCED:   'synced',
  PENDING:  'pending',
  OUTDATED: 'outdated',
  FAILED:   'failed',
};

// ─── User account status ──────────────────────────────────────────────────────
export const USER_STATUS = {
  ACTIVE:   'active',
  INACTIVE: 'inactive',
  BANNED:   'banned',
};

// ─── Product categories ───────────────────────────────────────────────────────
export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Apparel',
  'Home & Garden',
  'Sports',
  'Books',
  'Other',
];
