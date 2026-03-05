/**
 * Product Service
 * Business Logic Layer for Product operations
 */

import { ProductRepository } from '../repositories/product.repository';
import { Product, ProductFormData, ProductFilters, PaginationParams, ProductListResponse } from '../../../shared/types/product.types';
import { 
  validateProductName, 
  validateProductDescription, 
  validateProductPrice, 
  validateProductQuantity 
} from '../../../shared/utils/validation.utils';

export class ProductService {
  private productRepository: ProductRepository;

  constructor(productRepository?: ProductRepository) {
    this.productRepository = productRepository || new ProductRepository();
  }

  /**
   * Get all products with pagination and filtering
   */
  async getAllProducts(
    filters: ProductFilters = {},
    pagination: PaginationParams = { page: 1, pageSize: 10 }
  ): Promise<ProductListResponse> {
    const { products, total } = await this.productRepository.findAll(filters, pagination);
    
    const totalPages = Math.ceil(total / pagination.pageSize);

    return {
      products,
      total,
      page: pagination.page,
      pageSize: pagination.pageSize,
      totalPages
    };
  }

  /**
   * Get product by ID
   */
  async getProductById(id: number): Promise<Product> {
    const product = await this.productRepository.findById(id);
    
    if (!product) {
      throw new Error(`Product with ID ${id} not found`);
    }

    return product;
  }

  /**
   * Create new product
   */
  async createProduct(productData: ProductFormData): Promise<Product> {
    // Validate product data
    this.validateProductData(productData);

    return await this.productRepository.create(productData);
  }

  /**
   * Update existing product
   */
  async updateProduct(id: number, productData: Partial<ProductFormData>): Promise<Product> {
    // Check if product exists
    await this.getProductById(id);

    // Validate updated data
    if (productData.PRNAME !== undefined) {
      const error = validateProductName(productData.PRNAME);
      if (error) throw new Error(error);
    }
    if (productData.PRDESC !== undefined) {
      const error = validateProductDescription(productData.PRDESC);
      if (error) throw new Error(error);
    }
    if (productData.PRPRICE !== undefined) {
      const error = validateProductPrice(productData.PRPRICE);
      if (error) throw new Error(error);
    }
    if (productData.PRQTY !== undefined) {
      const error = validateProductQuantity(productData.PRQTY);
      if (error) throw new Error(error);
    }

    return await this.productRepository.update(id, productData);
  }

  /**
   * Delete product
   */
  async deleteProduct(id: number): Promise<void> {
    // Check if product exists
    await this.getProductById(id);

    const deleted = await this.productRepository.delete(id);
    
    if (!deleted) {
      throw new Error(`Failed to delete product with ID ${id}`);
    }
  }

  /**
   * Validate product data
   */
  private validateProductData(productData: ProductFormData): void {
    const errors: string[] = [];

    const nameError = validateProductName(productData.PRNAME);
    if (nameError) errors.push(nameError);

    const descError = validateProductDescription(productData.PRDESC);
    if (descError) errors.push(descError);

    const priceError = validateProductPrice(productData.PRPRICE);
    if (priceError) errors.push(priceError);

    const qtyError = validateProductQuantity(productData.PRQTY);
    if (qtyError) errors.push(qtyError);

    if (!productData.PRCAT) {
      errors.push('Product category is required');
    }

    if (!productData.PRSTAT) {
      errors.push('Product status is required');
    }

    if (errors.length > 0) {
      throw new Error(errors.join('; '));
    }
  }
}

