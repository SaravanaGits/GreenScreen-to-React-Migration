/**
 * Express Server
 * Main server entry point for reactPOCE2EHybrid
 */

import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { initializeDatabase, closeDatabase, getDatabase } from './database/connection';
import { serverConfig } from './config/server.config';
import { requestLogger } from './middleware/logger.middleware';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';
import { ProductRepository } from './repositories/product.repository';
import { ProductService } from './services/product.service';
import { ProductController } from './controllers/product.controller';
import { createProductRoutes } from './routes/product.routes';
import { CustomerController } from './controllers/customer.controller';
import { createCustomerRoutes } from './routes/customer.routes';
import { Router } from 'express';

// Load environment variables
dotenv.config();

const app: Application = express();

/**
 * Start Server
 */
const startServer = async (): Promise<void> => {
  try {
    // Initialize database first
    console.log('🔄 Initializing database...');
    const db = await initializeDatabase();

    // Initialize layers with database instance
    const productRepository = new ProductRepository(db);
    const productService = new ProductService(productRepository);
    const productController = new ProductController(productService);

    // Initialize customer controller (uses Profound.js for IBM i calls)
    const customerController = new CustomerController();

    // Create routes with initialized controllers
    const apiRouter = Router();
    apiRouter.use('/products', createProductRoutes(productController));
    apiRouter.use('/customers', createCustomerRoutes(customerController));

    // Health check endpoint
    apiRouter.get('/health', (req, res) => {
      res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        database: 'connected'
      });
    });

    /**
     * Middleware Configuration
     */
    app.use(helmet()); // Security headers
    app.use(cors(serverConfig.cors)); // CORS
    app.use(express.json()); // JSON body parser
    app.use(express.urlencoded({ extended: true })); // URL-encoded body parser
    app.use(requestLogger); // Request logging

    /**
     * API Routes
     */
    app.use('/api', apiRouter);

    /**
     * Error Handling
     */
    app.use(notFoundHandler);
    app.use(errorHandler);

    // Start listening
    const server = app.listen(serverConfig.port, serverConfig.host, () => {
      console.log('\n========================================');
      console.log('🚀 Server Started Successfully!');
      console.log('========================================');
      console.log(`📍 Environment: ${serverConfig.nodeEnv}`);
      console.log(`🌐 Server URL: http://${serverConfig.host}:${serverConfig.port}`);
      console.log(`🔗 API Base: http://${serverConfig.host}:${serverConfig.port}/api`);
      console.log(`💚 Health Check: http://${serverConfig.host}:${serverConfig.port}/api/health`);
      console.log('========================================\n');
    });

    server.on('error', (error: any) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`❌ Port ${serverConfig.port} is already in use`);
      } else {
        console.error('❌ Server error:', error);
      }
      process.exit(1);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

/**
 * Graceful Shutdown
 */
const gracefulShutdown = async (): Promise<void> => {
  console.log('\n🛑 Shutting down gracefully...');
  
  try {
    await closeDatabase();
    console.log('✅ Server shut down successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during shutdown:', error);
    process.exit(1);
  }
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

// Start the server
startServer();

export default app;


