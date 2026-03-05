/**
 * Custom Hook for Product Operations
 */

import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/api.service';
import {
  Product,
  ProductFormData,
  ProductFilters,
  PaginationParams
} from '../shared/types/product.types';

export const useProducts = (
  initialFilters: ProductFilters = {},
  initialPagination: PaginationParams = { page: 1, pageSize: 10 }
) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<ProductFilters>(initialFilters);
  const [pagination, setPagination] = useState<PaginationParams>(initialPagination);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiService.getProducts(filters, pagination);
      setProducts(response.products);
      setTotal(response.total);
      setTotalPages(response.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [filters, pagination]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const createProduct = async (productData: ProductFormData): Promise<Product> => {
    setLoading(true);
    setError(null);

    try {
      const newProduct = await apiService.createProduct(productData);
      await fetchProducts(); // Refresh the list
      return newProduct;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create product';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id: number, productData: Partial<ProductFormData>): Promise<Product> => {
    setLoading(true);
    setError(null);

    try {
      const updatedProduct = await apiService.updateProduct(id, productData);
      await fetchProducts(); // Refresh the list
      return updatedProduct;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update product';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id: number): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      await apiService.deleteProduct(id);
      await fetchProducts(); // Refresh the list
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete product';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters: ProductFilters) => {
    setFilters(newFilters);
    setPagination({ ...pagination, page: 1 }); // Reset to first page
  };

  const updatePagination = (newPagination: Partial<PaginationParams>) => {
    setPagination({ ...pagination, ...newPagination });
  };

  const refresh = () => {
    fetchProducts();
  };

  return {
    products,
    total,
    totalPages,
    loading,
    error,
    filters,
    pagination,
    createProduct,
    updateProduct,
    deleteProduct,
    updateFilters,
    updatePagination,
    refresh
  };
};

