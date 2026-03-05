/**
 * Shared Validation Utilities
 */

import { VALIDATION_RULES } from '../constants/product.constants';

export const validateProductName = (name: string): string | null => {
  if (!name || name.trim().length === 0) {
    return 'Product name is required';
  }
  if (name.length < VALIDATION_RULES.PRODUCT_NAME.MIN_LENGTH) {
    return `Product name must be at least ${VALIDATION_RULES.PRODUCT_NAME.MIN_LENGTH} characters`;
  }
  if (name.length > VALIDATION_RULES.PRODUCT_NAME.MAX_LENGTH) {
    return `Product name must not exceed ${VALIDATION_RULES.PRODUCT_NAME.MAX_LENGTH} characters`;
  }
  return null;
};

export const validateProductDescription = (description: string): string | null => {
  if (!description || description.trim().length === 0) {
    return 'Product description is required';
  }
  if (description.length < VALIDATION_RULES.PRODUCT_DESCRIPTION.MIN_LENGTH) {
    return `Description must be at least ${VALIDATION_RULES.PRODUCT_DESCRIPTION.MIN_LENGTH} characters`;
  }
  if (description.length > VALIDATION_RULES.PRODUCT_DESCRIPTION.MAX_LENGTH) {
    return `Description must not exceed ${VALIDATION_RULES.PRODUCT_DESCRIPTION.MAX_LENGTH} characters`;
  }
  return null;
};

export const validateProductPrice = (price: number): string | null => {
  if (price === null || price === undefined) {
    return 'Product price is required';
  }
  if (price < VALIDATION_RULES.PRODUCT_PRICE.MIN) {
    return `Price must be at least ${VALIDATION_RULES.PRODUCT_PRICE.MIN}`;
  }
  if (price > VALIDATION_RULES.PRODUCT_PRICE.MAX) {
    return `Price must not exceed ${VALIDATION_RULES.PRODUCT_PRICE.MAX}`;
  }
  return null;
};

export const validateProductQuantity = (quantity: number): string | null => {
  if (quantity === null || quantity === undefined) {
    return 'Product quantity is required';
  }
  if (quantity < VALIDATION_RULES.PRODUCT_QUANTITY.MIN) {
    return `Quantity must be at least ${VALIDATION_RULES.PRODUCT_QUANTITY.MIN}`;
  }
  if (quantity > VALIDATION_RULES.PRODUCT_QUANTITY.MAX) {
    return `Quantity must not exceed ${VALIDATION_RULES.PRODUCT_QUANTITY.MAX}`;
  }
  if (!Number.isInteger(quantity)) {
    return 'Quantity must be a whole number';
  }
  return null;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(date);
};

