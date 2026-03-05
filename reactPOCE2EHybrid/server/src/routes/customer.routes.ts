/**
 * Customer Routes
 * API routes for customer operations using IBM i programs
 */

import { Router } from 'express';
import { CustomerController } from '../controllers/customer.controller';

export const createCustomerRoutes = (controller: CustomerController): Router => {
  const router = Router();

  // Get customer by customer number
  router.get('/:customerNumber', (req, res) => controller.getCustomer(req, res));

  // Create new customer
  router.post('/', (req, res) => controller.createCustomer(req, res));

  // Update customer
  router.put('/:customerNumber', (req, res) => controller.updateCustomer(req, res));

  return router;
};

