/**
 * Product Repository
 * Data Access Layer for Product operations
 */

import { Database } from 'sqlite';
import { getDatabase } from '../database/connection';
import { Product, ProductFormData, ProductFilters, PaginationParams } from '../../../shared/types/product.types';

export class ProductRepository {
  private db: Database | any;

  constructor(db?: Database | any) {
    this.db = db || getDatabase();
  }

  /**
   * Get all products with pagination and filtering
   */
  async findAll(
    filters: ProductFilters = {},
    pagination: PaginationParams = { page: 1, pageSize: 10 }
  ): Promise<{ products: Product[]; total: number }> {
    let query = 'SELECT * FROM PRODUCTS WHERE 1=1';
    const params: any[] = [];

    // Apply filters
    if (filters.category) {
      query += ' AND PRCAT = ?';
      params.push(filters.category);
    }

    if (filters.status) {
      query += ' AND PRSTAT = ?';
      params.push(filters.status);
    }

    if (filters.minPrice !== undefined) {
      query += ' AND PRPRICE >= ?';
      params.push(filters.minPrice);
    }

    if (filters.maxPrice !== undefined) {
      query += ' AND PRPRICE <= ?';
      params.push(filters.maxPrice);
    }

    if (filters.searchTerm) {
      query += ' AND (PRNAME LIKE ? OR PRDESC LIKE ?)';
      const searchPattern = `%${filters.searchTerm}%`;
      params.push(searchPattern, searchPattern);
    }

    // Get total count
    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*) as total');
    const countResult = await this.db.get(countQuery, params);
    const total = countResult.total;

    // Apply sorting
    const sortBy = pagination.sortBy || 'PRID';
    const sortOrder = pagination.sortOrder || 'desc';
    query += ` ORDER BY ${sortBy} ${sortOrder}`;

    // Apply pagination
    const offset = (pagination.page - 1) * pagination.pageSize;
    query += ' LIMIT ? OFFSET ?';
    params.push(pagination.pageSize, offset);

    const products = await this.db.all(query, params);

    return { products, total };
  }

  /**
   * Find product by ID
   */
  async findById(id: number): Promise<Product | null> {
    const product = await this.db.get(
      'SELECT * FROM PRODUCTS WHERE PRID = ?',
      [id]
    );
    return product || null;
  }

  /**
   * Create new product
   */
  async create(productData: ProductFormData): Promise<Product> {
    const result = await this.db.run(
      `INSERT INTO PRODUCTS (PRNAME, PRDESC, PRPRICE, PRQTY, PRCAT, PRSTAT)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        productData.PRNAME,
        productData.PRDESC,
        productData.PRPRICE,
        productData.PRQTY,
        productData.PRCAT,
        productData.PRSTAT
      ]
    );

    const newProduct = await this.findById(result.lastID!);
    if (!newProduct) {
      throw new Error('Failed to create product');
    }

    return newProduct;
  }

  /**
   * Update existing product
   */
  async update(id: number, productData: Partial<ProductFormData>): Promise<Product> {
    const updates: string[] = [];
    const params: any[] = [];

    if (productData.PRNAME !== undefined) {
      updates.push('PRNAME = ?');
      params.push(productData.PRNAME);
    }
    if (productData.PRDESC !== undefined) {
      updates.push('PRDESC = ?');
      params.push(productData.PRDESC);
    }
    if (productData.PRPRICE !== undefined) {
      updates.push('PRPRICE = ?');
      params.push(productData.PRPRICE);
    }
    if (productData.PRQTY !== undefined) {
      updates.push('PRQTY = ?');
      params.push(productData.PRQTY);
    }
    if (productData.PRCAT !== undefined) {
      updates.push('PRCAT = ?');
      params.push(productData.PRCAT);
    }
    if (productData.PRSTAT !== undefined) {
      updates.push('PRSTAT = ?');
      params.push(productData.PRSTAT);
    }

    updates.push('PRUDATE = CURRENT_TIMESTAMP');
    params.push(id);

    await this.db.run(
      `UPDATE PRODUCTS SET ${updates.join(', ')} WHERE PRID = ?`,
      params
    );

    const updatedProduct = await this.findById(id);
    if (!updatedProduct) {
      throw new Error('Product not found after update');
    }

    return updatedProduct;
  }

  /**
   * Delete product
   */
  async delete(id: number): Promise<boolean> {
    const result = await this.db.run('DELETE FROM PRODUCTS WHERE PRID = ?', [id]);
    return (result.changes || 0) > 0;
  }
}

