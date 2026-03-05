/**
 * Product Controller
 * Handles HTTP requests for Product operations
 */

import { Request, Response } from 'express';
import { ProductService } from '../services/product.service';
import { ProductFormData, ProductFilters, PaginationParams } from '../../../shared/types/product.types';

export class ProductController {
  private productService: ProductService;

  constructor(productService?: ProductService) {
    this.productService = productService || new ProductService();
  }

  /**
   * GET /api/products
   * Get all products with pagination and filtering
   */
  getAllProducts = async (req: Request, res: Response): Promise<void> => {
    try {
      const filters: ProductFilters = {
        category: req.query.category as string,
        status: req.query.status as string,
        minPrice: req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined,
        maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
        searchTerm: req.query.searchTerm as string
      };

      const pagination: PaginationParams = {
        page: parseInt(req.query.page as string) || 1,
        pageSize: parseInt(req.query.pageSize as string) || 10,
        sortBy: req.query.sortBy as string,
        sortOrder: (req.query.sortOrder as 'asc' | 'desc') || 'desc'
      };

      const result = await this.productService.getAllProducts(filters, pagination);

      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      });
    }
  };

  /**
   * GET /api/products/:id
   * Get product by ID
   */
  getProductById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid product ID'
        });
        return;
      }

      const product = await this.productService.getProductById(id);

      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message.includes('not found') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      });
    }
  };

  /**
   * POST /api/products
   * Create new product
   */
  createProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const productData: ProductFormData = req.body;

      const newProduct = await this.productService.createProduct(productData);

      res.status(201).json({
        success: true,
        data: newProduct,
        message: 'Product created successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create product'
      });
    }
  };

  /**
   * PUT /api/products/:id
   * Update existing product
   */
  updateProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid product ID'
        });
        return;
      }

      const productData: Partial<ProductFormData> = req.body;

      const updatedProduct = await this.productService.updateProduct(id, productData);

      res.json({
        success: true,
        data: updatedProduct,
        message: 'Product updated successfully'
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message.includes('not found') ? 404 : 400;
      res.status(statusCode).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update product'
      });
    }
  };

  /**
   * DELETE /api/products/:id
   * Delete product
   */
  deleteProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        res.status(400).json({
          success: false,
          error: 'Invalid product ID'
        });
        return;
      }

      await this.productService.deleteProduct(id);

      res.json({
        success: true,
        message: 'Product deleted successfully'
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message.includes('not found') ? 404 : 500;
      res.status(statusCode).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete product'
      });
    }
  };
}

