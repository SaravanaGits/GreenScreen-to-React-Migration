/**
 * Customer Controller
 * Example controller demonstrating IBM i program calls through Profound.js
 * Uses mock data in development, real IBM i calls in production
 */

import { Request, Response } from 'express';
import { profoundJSAdapter, ProgramParameter } from '../utils/profoundjs-adapter';
import profoundJSConfig from '../config/profoundjs.config';

export class CustomerController {
  /**
   * Get customer details by customer number
   * Calls IBM i program CUSTINQPGM
   */
  async getCustomer(req: Request, res: Response): Promise<void> {
    try {
      const { customerNumber } = req.params;

      console.log(`\n📋 Customer Inquiry Request: ${customerNumber}`);

      // Define program parameters
      const parameters: ProgramParameter[] = [
        {
          name: 'CUSTNO',
          type: 'char',
          length: 6,
          value: customerNumber.padEnd(6, ' '),
          io: 'both'
        },
        {
          name: 'NAME',
          type: 'char',
          length: 30,
          value: '',
          io: 'output'
        },
        {
          name: 'ADDRESS',
          type: 'char',
          length: 30,
          value: '',
          io: 'output'
        },
        {
          name: 'CITY',
          type: 'char',
          length: 20,
          value: '',
          io: 'output'
        },
        {
          name: 'STATE',
          type: 'char',
          length: 2,
          value: '',
          io: 'output'
        },
        {
          name: 'ZIP',
          type: 'char',
          length: 10,
          value: '',
          io: 'output'
        },
        {
          name: 'PHONE',
          type: 'char',
          length: 15,
          value: '',
          io: 'output'
        },
        {
          name: 'CREDITLMT',
          type: 'packed',
          length: 11,
          decimals: 2,
          value: 0,
          io: 'output'
        },
        {
          name: 'BALANCE',
          type: 'packed',
          length: 11,
          decimals: 2,
          value: 0,
          io: 'output'
        },
        {
          name: 'STATUS',
          type: 'char',
          length: 1,
          value: '',
          io: 'output'
        }
      ];

      // Call IBM i program through Profound.js
      const result = await profoundJSAdapter.callProgram(
        'CUSTINQPGM',
        profoundJSConfig.ibmi.library,
        parameters
      );

      if (!result.success) {
        res.status(500).json({
          success: false,
          error: result.error || 'Program call failed',
          mockMode: profoundJSConfig.mock.enabled
        });
        return;
      }

      // Extract output parameters
      const customerData = {
        customerNumber: result.parameters.find(p => p.name === 'CUSTNO')?.value.trim(),
        name: result.parameters.find(p => p.name === 'NAME')?.value.trim(),
        address: result.parameters.find(p => p.name === 'ADDRESS')?.value.trim(),
        city: result.parameters.find(p => p.name === 'CITY')?.value.trim(),
        state: result.parameters.find(p => p.name === 'STATE')?.value.trim(),
        zip: result.parameters.find(p => p.name === 'ZIP')?.value.trim(),
        phone: result.parameters.find(p => p.name === 'PHONE')?.value.trim(),
        creditLimit: result.parameters.find(p => p.name === 'CREDITLMT')?.value,
        balance: result.parameters.find(p => p.name === 'BALANCE')?.value,
        status: result.parameters.find(p => p.name === 'STATUS')?.value
      };

      res.json({
        success: true,
        data: customerData,
        messages: result.messages,
        executionTime: result.executionTime,
        mockMode: profoundJSConfig.mock.enabled
      });

    } catch (error) {
      console.error('❌ Error in getCustomer:', error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  /**
   * Update customer information
   * Calls IBM i program CUSTMAINTPGM
   */
  async updateCustomer(req: Request, res: Response): Promise<void> {
    try {
      const { customerNumber } = req.params;
      const customerData = req.body;

      console.log(`\n✏️  Customer Update Request: ${customerNumber}`);

      const parameters: ProgramParameter[] = [
        {
          name: 'ACTION',
          type: 'char',
          length: 1,
          value: 'U', // U = Update
          io: 'input'
        },
        {
          name: 'CUSTNO',
          type: 'char',
          length: 6,
          value: customerNumber.padEnd(6, ' '),
          io: 'both'
        },
        {
          name: 'NAME',
          type: 'char',
          length: 30,
          value: (customerData.name || '').padEnd(30, ' '),
          io: 'both'
        },
        {
          name: 'ADDRESS',
          type: 'char',
          length: 30,
          value: (customerData.address || '').padEnd(30, ' '),
          io: 'both'
        },
        {
          name: 'CITY',
          type: 'char',
          length: 20,
          value: (customerData.city || '').padEnd(20, ' '),
          io: 'both'
        },
        {
          name: 'STATE',
          type: 'char',
          length: 2,
          value: (customerData.state || '').padEnd(2, ' '),
          io: 'both'
        },
        {
          name: 'ZIP',
          type: 'char',
          length: 10,
          value: (customerData.zip || '').padEnd(10, ' '),
          io: 'both'
        },
        {
          name: 'PHONE',
          type: 'char',
          length: 15,
          value: (customerData.phone || '').padEnd(15, ' '),
          io: 'both'
        },
        {
          name: 'SUCCESS',
          type: 'char',
          length: 1,
          value: '',
          io: 'output'
        },
        {
          name: 'MESSAGE',
          type: 'char',
          length: 50,
          value: '',
          io: 'output'
        }
      ];

      const result = await profoundJSAdapter.callProgram(
        'CUSTMAINTPGM',
        profoundJSConfig.ibmi.library,
        parameters
      );

      if (!result.success) {
        res.status(500).json({
          success: false,
          error: result.error || 'Program call failed'
        });
        return;
      }

      const success = result.parameters.find(p => p.name === 'SUCCESS')?.value === '1';
      const message = result.parameters.find(p => p.name === 'MESSAGE')?.value.trim();

      res.json({
        success,
        message,
        executionTime: result.executionTime,
        mockMode: profoundJSConfig.mock.enabled
      });

    } catch (error) {
      console.error('❌ Error in updateCustomer:', error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  /**
   * Create new customer
   * Calls IBM i program CUSTMAINTPGM with action 'A' (Add)
   */
  async createCustomer(req: Request, res: Response): Promise<void> {
    try {
      const customerData = req.body;

      console.log(`\n➕ Customer Create Request`);

      const parameters: ProgramParameter[] = [
        {
          name: 'ACTION',
          type: 'char',
          length: 1,
          value: 'A', // A = Add
          io: 'input'
        },
        {
          name: 'CUSTNO',
          type: 'char',
          length: 6,
          value: (customerData.customerNumber || '').padEnd(6, ' '),
          io: 'both'
        },
        {
          name: 'NAME',
          type: 'char',
          length: 30,
          value: (customerData.name || '').padEnd(30, ' '),
          io: 'input'
        },
        {
          name: 'ADDRESS',
          type: 'char',
          length: 30,
          value: (customerData.address || '').padEnd(30, ' '),
          io: 'input'
        },
        {
          name: 'CITY',
          type: 'char',
          length: 20,
          value: (customerData.city || '').padEnd(20, ' '),
          io: 'input'
        },
        {
          name: 'STATE',
          type: 'char',
          length: 2,
          value: (customerData.state || '').padEnd(2, ' '),
          io: 'input'
        },
        {
          name: 'ZIP',
          type: 'char',
          length: 10,
          value: (customerData.zip || '').padEnd(10, ' '),
          io: 'input'
        },
        {
          name: 'PHONE',
          type: 'char',
          length: 15,
          value: (customerData.phone || '').padEnd(15, ' '),
          io: 'input'
        },
        {
          name: 'SUCCESS',
          type: 'char',
          length: 1,
          value: '',
          io: 'output'
        },
        {
          name: 'MESSAGE',
          type: 'char',
          length: 50,
          value: '',
          io: 'output'
        }
      ];

      const result = await profoundJSAdapter.callProgram(
        'CUSTMAINTPGM',
        profoundJSConfig.ibmi.library,
        parameters
      );

      if (!result.success) {
        res.status(500).json({
          success: false,
          error: result.error || 'Program call failed'
        });
        return;
      }

      const success = result.parameters.find(p => p.name === 'SUCCESS')?.value === '1';
      const message = result.parameters.find(p => p.name === 'MESSAGE')?.value.trim();
      const generatedCustNo = result.parameters.find(p => p.name === 'CUSTNO')?.value.trim();

      res.json({
        success,
        message,
        customerNumber: generatedCustNo,
        executionTime: result.executionTime,
        mockMode: profoundJSConfig.mock.enabled
      });

    } catch (error) {
      console.error('❌ Error in createCustomer:', error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}

