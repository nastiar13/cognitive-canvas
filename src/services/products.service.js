import * as productsApi from '@/api/products.api';

export async function fetchProducts(params) {
  return productsApi.getProducts(params);
}

export async function fetchProduct(id) {
  return productsApi.getProduct(id);
}

export async function saveProduct(data, id = null) {
  if (id) return productsApi.updateProduct(id, data);
  return productsApi.createProduct(data);
}

export async function removeProduct(id) {
  return productsApi.deleteProduct(id);
}

export async function triggerSync() {
  return productsApi.syncKnowledgeBase();
}
