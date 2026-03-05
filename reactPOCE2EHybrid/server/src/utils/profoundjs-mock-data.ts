/**
 * Profound.js Mock Data Provider
 * Provides realistic mock data for IBM i program calls during development
 * This simulates what would come back from real IBM i programs
 */

import { ProgramParameter } from './profoundjs-adapter';

interface MockProgramResponse {
  parameters: ProgramParameter[];
  messages: string[];
}

class ProfoundJSMockData {
  /**
   * Get mock data for a specific program
   */
  getProgramMockData(programName: string, inputParams: ProgramParameter[]): MockProgramResponse {
    const upperProgramName = programName.toUpperCase();

    // Route to specific mock data based on program name
    switch (upperProgramName) {
      case 'CUSTINQ':
      case 'CUSTINQPGM':
        return this.mockCustomerInquiry(inputParams);
      
      case 'CUSTMAINT':
      case 'CUSTMAINTPGM':
        return this.mockCustomerMaintenance(inputParams);
      
      case 'ORDINQ':
      case 'ORDINQPGM':
        return this.mockOrderInquiry(inputParams);
      
      case 'PRODLIST':
      case 'PRODLISTPGM':
        return this.mockProductList(inputParams);
      
      case 'INVUPD':
      case 'INVUPDPGM':
        return this.mockInventoryUpdate(inputParams);
      
      default:
        return this.mockGenericProgram(inputParams);
    }
  }

  /**
   * Mock Customer Inquiry Program (CUSTINQ)
   */
  private mockCustomerInquiry(inputParams: ProgramParameter[]): MockProgramResponse {
    const customerNumber = inputParams.find(p => p.name === 'CUSTNO' || p.name === 'customerNumber')?.value || '123456';

    // Simulate customer data from IBM i
    const mockCustomers: { [key: string]: any } = {
      '123456': {
        custno: '123456',
        name: 'ACME Corporation',
        address: '123 Main Street',
        city: 'Chicago',
        state: 'IL',
        zip: '60601',
        phone: '312-555-0100',
        creditLimit: 50000.00,
        balance: 12500.50,
        status: 'A'
      },
      '234567': {
        custno: '234567',
        name: 'Global Industries Inc',
        address: '456 Oak Avenue',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        phone: '212-555-0200',
        creditLimit: 100000.00,
        balance: 45000.00,
        status: 'A'
      },
      '345678': {
        custno: '345678',
        name: 'Tech Solutions LLC',
        address: '789 Tech Drive',
        city: 'San Francisco',
        state: 'CA',
        zip: '94102',
        phone: '415-555-0300',
        creditLimit: 75000.00,
        balance: 0.00,
        status: 'A'
      }
    };

    const customer = mockCustomers[customerNumber] || {
      custno: customerNumber,
      name: 'Customer Not Found',
      address: '',
      city: '',
      state: '',
      zip: '',
      phone: '',
      creditLimit: 0,
      balance: 0,
      status: 'I'
    };

    return {
      parameters: [
        { name: 'CUSTNO', type: 'char', length: 6, value: customer.custno, io: 'both' },
        { name: 'NAME', type: 'char', length: 30, value: customer.name, io: 'output' },
        { name: 'ADDRESS', type: 'char', length: 30, value: customer.address, io: 'output' },
        { name: 'CITY', type: 'char', length: 20, value: customer.city, io: 'output' },
        { name: 'STATE', type: 'char', length: 2, value: customer.state, io: 'output' },
        { name: 'ZIP', type: 'char', length: 10, value: customer.zip, io: 'output' },
        { name: 'PHONE', type: 'char', length: 15, value: customer.phone, io: 'output' },
        { name: 'CREDITLMT', type: 'packed', length: 11, decimals: 2, value: customer.creditLimit, io: 'output' },
        { name: 'BALANCE', type: 'packed', length: 11, decimals: 2, value: customer.balance, io: 'output' },
        { name: 'STATUS', type: 'char', length: 1, value: customer.status, io: 'output' }
      ],
      messages: customer.status === 'I' ? ['Customer not found or inactive'] : ['Customer inquiry successful']
    };
  }

  /**
   * Mock Customer Maintenance Program (CUSTMAINT)
   */
  private mockCustomerMaintenance(inputParams: ProgramParameter[]): MockProgramResponse {
    const action = inputParams.find(p => p.name === 'ACTION')?.value || 'A';
    const customerNumber = inputParams.find(p => p.name === 'CUSTNO')?.value || '';

    let message = '';
    let success = '1';

    switch (action) {
      case 'A': // Add
        message = `Customer ${customerNumber} added successfully`;
        break;
      case 'U': // Update
        message = `Customer ${customerNumber} updated successfully`;
        break;
      case 'D': // Delete
        message = `Customer ${customerNumber} deleted successfully`;
        break;
      default:
        message = 'Invalid action';
        success = '0';
    }

    return {
      parameters: [
        ...inputParams.map(p => ({ ...p, io: 'both' as const })),
        { name: 'SUCCESS', type: 'char', length: 1, value: success, io: 'output' },
        { name: 'MESSAGE', type: 'char', length: 50, value: message, io: 'output' }
      ],
      messages: [message]
    };
  }

  /**
   * Mock Order Inquiry Program (ORDINQ)
   */
  private mockOrderInquiry(inputParams: ProgramParameter[]): MockProgramResponse {
    const orderNumber = inputParams.find(p => p.name === 'ORDNO')?.value || '1001';

    const mockOrders: { [key: string]: any } = {
      '1001': {
        ordno: '1001',
        custno: '123456',
        orderDate: '2026-03-01',
        shipDate: '2026-03-05',
        total: 5250.00,
        status: 'S', // Shipped
        items: 5
      },
      '1002': {
        ordno: '1002',
        custno: '234567',
        orderDate: '2026-03-03',
        shipDate: '',
        total: 12500.00,
        status: 'P', // Pending
        items: 8
      }
    };

    const order = mockOrders[orderNumber] || {
      ordno: orderNumber,
      custno: '',
      orderDate: '',
      shipDate: '',
      total: 0,
      status: 'N', // Not found
      items: 0
    };

    return {
      parameters: [
        { name: 'ORDNO', type: 'char', length: 10, value: order.ordno, io: 'both' },
        { name: 'CUSTNO', type: 'char', length: 6, value: order.custno, io: 'output' },
        { name: 'ORDDATE', type: 'date', length: 10, value: order.orderDate, io: 'output' },
        { name: 'SHIPDATE', type: 'date', length: 10, value: order.shipDate, io: 'output' },
        { name: 'TOTAL', type: 'packed', length: 11, decimals: 2, value: order.total, io: 'output' },
        { name: 'STATUS', type: 'char', length: 1, value: order.status, io: 'output' },
        { name: 'ITEMS', type: 'integer', length: 5, value: order.items, io: 'output' }
      ],
      messages: order.status === 'N' ? ['Order not found'] : ['Order inquiry successful']
    };
  }

  /**
   * Mock Product List Program (PRODLIST)
   */
  private mockProductList(inputParams: ProgramParameter[]): MockProgramResponse {
    const category = inputParams.find(p => p.name === 'CATEGORY')?.value || '';

    // Return array of products (simulating subfile data)
    const products = [
      { id: 'P001', name: 'Laptop Pro 15', price: 1299.99, qty: 25, cat: 'Electronics' },
      { id: 'P002', name: 'Wireless Mouse', price: 29.99, qty: 150, cat: 'Electronics' },
      { id: 'P003', name: 'Office Chair', price: 249.99, qty: 40, cat: 'Furniture' },
      { id: 'P004', name: 'Desk Lamp', price: 39.99, qty: 75, cat: 'Furniture' },
      { id: 'P005', name: 'USB-C Cable', price: 12.99, qty: 200, cat: 'Electronics' }
    ].filter(p => !category || p.cat === category);

    return {
      parameters: [
        { name: 'CATEGORY', type: 'char', length: 20, value: category, io: 'input' },
        { name: 'COUNT', type: 'integer', length: 5, value: products.length, io: 'output' },
        { name: 'PRODUCTS', type: 'char', length: 1000, value: JSON.stringify(products), io: 'output' }
      ],
      messages: [`Found ${products.length} products`]
    };
  }

  /**
   * Mock Inventory Update Program (INVUPD)
   */
  private mockInventoryUpdate(inputParams: ProgramParameter[]): MockProgramResponse {
    const productId = inputParams.find(p => p.name === 'PRODID')?.value || '';
    const quantity = inputParams.find(p => p.name === 'QTY')?.value || 0;
    const action = inputParams.find(p => p.name === 'ACTION')?.value || 'A'; // A=Add, S=Subtract

    const newQty = action === 'A' ? quantity : -quantity;

    return {
      parameters: [
        { name: 'PRODID', type: 'char', length: 10, value: productId, io: 'both' },
        { name: 'QTY', type: 'integer', length: 5, value: quantity, io: 'both' },
        { name: 'ACTION', type: 'char', length: 1, value: action, io: 'input' },
        { name: 'NEWQTY', type: 'integer', length: 5, value: Math.abs(newQty), io: 'output' },
        { name: 'SUCCESS', type: 'char', length: 1, value: '1', io: 'output' },
        { name: 'MESSAGE', type: 'char', length: 50, value: 'Inventory updated successfully', io: 'output' }
      ],
      messages: ['Inventory updated successfully']
    };
  }

  /**
   * Generic mock program (fallback)
   */
  private mockGenericProgram(inputParams: ProgramParameter[]): MockProgramResponse {
    return {
      parameters: inputParams.map(p => ({
        ...p,
        value: p.io === 'output' || p.io === 'both' ? `MOCK_${p.name}` : p.value,
        io: p.io
      })),
      messages: ['Generic program executed successfully (MOCK MODE)']
    };
  }
}

export const profoundJSMockData = new ProfoundJSMockData();

