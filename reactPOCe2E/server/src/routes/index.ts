/**
 * Main Routes Index
 */

import { Router } from 'express';
import productRoutes from './product.routes';

const router = Router();

// API Routes
router.use('/products', productRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

export default router;

