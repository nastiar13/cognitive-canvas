import { useState, useCallback } from 'react';
import * as productsService from '@/services/products.service';

export function useProducts() {
  const [products, setProducts]   = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError]         = useState(null);

  const fetchProducts = useCallback(async (params) => {
    setIsLoading(true);
    setError(null);
    try {
      const { products: list } = await productsService.fetchProducts(params);
      setProducts(list);
      return list;
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveProduct = useCallback(async (data, id = null) => {
    const saved = await productsService.saveProduct(data, id);
    setProducts((prev) =>
      id ? prev.map((p) => (p.id === id ? saved : p)) : [saved, ...prev]
    );
    return saved;
  }, []);

  const removeProduct = useCallback(async (id) => {
    await productsService.removeProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const triggerSync = useCallback(async () => {
    const result = await productsService.triggerSync();
    // Re-fetch after sync so statuses update
    await fetchProducts();
    return result;
  }, [fetchProducts]);

  return { products, isLoading, error, fetchProducts, saveProduct, removeProduct, triggerSync };
}
