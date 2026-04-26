import client from './client';
import { USE_MOCK_API } from '@/config/env';
import { MOCK_PRODUCTS } from './mocks/products.mock';
import { SYNC_STATUS } from '@/config/constants';

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

let products = [...MOCK_PRODUCTS];

/**
 * Get all products with optional filters.
 * @param {{ category?: string, search?: string, page?: number, limit?: number }} params
 */
export async function getProducts(params = {}) {
  if (USE_MOCK_API) {
    await delay(450);
    let result = [...products];
    if (params.search) {
      const q = params.search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
      );
    }
    if (params.category) result = result.filter((p) => p.category === params.category);
    return { products: result, total: result.length };
  }
  const { data } = await client.get('/products', { params });
  return data;
}

/** Get a single product by ID. */
export async function getProduct(id) {
  if (USE_MOCK_API) {
    await delay(250);
    const product = products.find((p) => p.id === id);
    if (!product) throw new Error('Product not found.');
    return product;
  }
  const { data } = await client.get(`/products/${id}`);
  return data;
}

/** Create a new product. */
export async function createProduct(formData) {
  if (USE_MOCK_API) {
    await delay(600);
    const newProduct = {
      id: `p${Date.now()}`,
      syncStatus: SYNC_STATUS.PENDING,
      imageUrl: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...formData,
    };
    products.unshift(newProduct);
    return newProduct;
  }
  const { data } = await client.post('/products', formData);
  return data;
}

/** Update an existing product. */
export async function updateProduct(id, updates) {
  if (USE_MOCK_API) {
    await delay(500);
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error('Product not found.');
    products[idx] = { ...products[idx], ...updates, updatedAt: new Date().toISOString() };
    return products[idx];
  }
  const { data } = await client.put(`/products/${id}`, updates);
  return data;
}

/** Delete a product. */
export async function deleteProduct(id) {
  if (USE_MOCK_API) {
    await delay(350);
    products = products.filter((p) => p.id !== id);
    return { success: true };
  }
  const { data } = await client.delete(`/products/${id}`);
  return data;
}

/**
 * Trigger a knowledge base sync for all pending/outdated products.
 * Returns a job status object.
 */
export async function syncKnowledgeBase() {
  if (USE_MOCK_API) {
    await delay(1500);
    products = products.map((p) =>
      p.syncStatus !== SYNC_STATUS.FAILED
        ? { ...p, syncStatus: SYNC_STATUS.SYNCED, updatedAt: new Date().toISOString() }
        : p
    );
    return { jobId: `job_${Date.now()}`, status: 'completed', syncedCount: products.length - 1 };
  }
  const { data } = await client.post('/knowledge-base/sync');
  return data;
}
