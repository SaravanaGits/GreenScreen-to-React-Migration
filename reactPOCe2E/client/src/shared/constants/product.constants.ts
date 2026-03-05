/**
 * Shared Product Constants
 * Used across both client and server
 */

export const PRODUCT_CATEGORIES = {
  ELECTRONICS: 'Electronics',
  CLOTHING: 'Clothing',
  FOOD: 'Food',
  BOOKS: 'Books',
  TOYS: 'Toys',
  SPORTS: 'Sports',
  HOME: 'Home',
  OTHER: 'Other'
} as const;

export const PRODUCT_STATUS = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  DISCONTINUED: 'Discontinued',
  OUT_OF_STOCK: 'Out of Stock'
} as const;

export const VALIDATION_RULES = {
  PRODUCT_NAME: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 100
  },
  PRODUCT_DESCRIPTION: {
    MIN_LENGTH: 10,
    MAX_LENGTH: 500
  },
  PRODUCT_PRICE: {
    MIN: 0.01,
    MAX: 999999.99
  },
  PRODUCT_QUANTITY: {
    MIN: 0,
    MAX: 999999
  }
} as const;

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100
} as const;

export const API_ENDPOINTS = {
  PRODUCTS: '/api/products',
  PRODUCT_BY_ID: (id: number) => `/api/products/${id}`,
  PRODUCT_SEARCH: '/api/products/search'
} as const;

