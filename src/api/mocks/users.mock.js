import { MOCK_USERS_DB } from '@/api/mocks/auth.mock';
import { MOCK_PRODUCTS } from '@/api/mocks/products.mock';

export const MOCK_USERS_MANAGEMENT = MOCK_USERS_DB.map(({ password: _p, ...u }) => u);

export { MOCK_USERS_DB, MOCK_PRODUCTS };
