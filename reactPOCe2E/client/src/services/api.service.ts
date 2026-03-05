/**
 * API Service
 * Handles all HTTP requests to the backend
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import {
  Product,
  ProductFormData,
  ProductListResponse,
  ApiResponse,
  ProductFilters,
  PaginationParams
} from '../shared/types/product.types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 30000
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  /**
   * Get all products with pagination and filtering
   */
  async getProducts(
    filters: ProductFilters = {},
    pagination: PaginationParams = { page: 1, pageSize: 10 }
  ): Promise<ProductListResponse> {
    const params = {
      ...filters,
      ...pagination
    };

    const response = await this.client.get<ApiResponse<ProductListResponse>>('/products', { params });
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch products');
    }

    return response.data.data;
  }

  /**
   * Get product by ID
   */
  async getProductById(id: number): Promise<Product> {
    const response = await this.client.get<ApiResponse<Product>>(`/products/${id}`);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch product');
    }

    return response.data.data;
  }

  /**
   * Create new product
   */
  async createProduct(productData: ProductFormData): Promise<Product> {
    const response = await this.client.post<ApiResponse<Product>>('/products', productData);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to create product');
    }

    return response.data.data;
  }

  /**
   * Update existing product
   */
  async updateProduct(id: number, productData: Partial<ProductFormData>): Promise<Product> {
    const response = await this.client.put<ApiResponse<Product>>(`/products/${id}`, productData);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to update product');
    }

    return response.data.data;
  }

  /**
   * Delete product
   */
  async deleteProduct(id: number): Promise<void> {
    const response = await this.client.delete<ApiResponse<void>>(`/products/${id}`);
    
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to delete product');
    }
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.client.get('/health');
      return response.data.success === true;
    } catch (error) {
      return false;
    }
  }
}

export const apiService = new ApiService();

