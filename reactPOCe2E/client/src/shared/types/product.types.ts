/**
 * Shared Product Type Definitions
 * Used across both client and server
 */

export interface Product {
  PRID: number;
  PRNAME: string;
  PRDESC: string;
  PRPRICE: number;
  PRQTY: number;
  PRCAT: string;
  PRSTAT: string;
  PRCDATE: string;
  PRUDATE: string;
}

export interface ProductFormData {
  PRNAME: string;
  PRDESC: string;
  PRPRICE: number;
  PRQTY: number;
  PRCAT: string;
  PRSTAT: string;
}

export interface ProductFilters {
  category?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  searchTerm?: string;
}

export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

