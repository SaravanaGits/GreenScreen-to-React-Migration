/**
 * Product Routes
 */

import { Router } from 'express';
import { ProductController } from '../controllers/product.controller';

// Create product routes factory function
export const createProductRoutes = (productController?: ProductController): Router => {
  const router = Router();
  const controller = productController || new ProductController();

  // GET /api/products - Get all products
  router.get('/', controller.getAllProducts);

  // GET /api/products/:id - Get product by ID
  router.get('/:id', controller.getProductById);

  // POST /api/products - Create new product
  router.post('/', controller.createProduct);

  // PUT /api/products/:id - Update product
  router.put('/:id', controller.updateProduct);

  // DELETE /api/products/:id - Delete product
  router.delete('/:id', controller.deleteProduct);

  return router;
};

