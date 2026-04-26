// ─── API ──────────────────────────────────────────────────────────────────────
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api';

/** Set to "true" to use fixture data instead of real HTTP calls */
export const USE_MOCK_API =
  (import.meta.env.VITE_USE_MOCK_API ?? 'true') === 'true';
