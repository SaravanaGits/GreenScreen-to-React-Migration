/**
 * Database Connection Manager
 * Handles DB2 connection with fallback to SQLite
 * Priority: DB2 -> SQLite (if DB2 config not available)
 */

import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';
import fs from 'fs';
import { databaseConfig } from '../config/database.config';

// Database type
type DatabaseType = 'db2' | 'sqlite';

let db: Database | null = null;
let db2Pool: any = null;
let currentDbType: DatabaseType = 'sqlite';

/**
 * Check if DB2 configuration is available
 */
const isDB2ConfigAvailable = (): boolean => {
  return !!(
    process.env.DB2_DATABASE &&
    process.env.DB2_HOST &&
    process.env.DB2_USER &&
    process.env.DB2_PASSWORD
  );
};

/**
 * Initialize DB2 connection
 */
const initializeDB2 = async (): Promise<any> => {
  try {
    // Dynamically import ibm_db (only if DB2 config is available)
    const ibmdb = await import('ibm_db');

    const connStr = `DATABASE=${databaseConfig.db2.database};` +
                    `HOSTNAME=${databaseConfig.db2.hostname};` +
                    `PORT=${databaseConfig.db2.port};` +
                    `PROTOCOL=TCPIP;` +
                    `UID=${databaseConfig.db2.username};` +
                    `PWD=${databaseConfig.db2.password};`;

    return new Promise((resolve, reject) => {
      ibmdb.open(connStr, (err: any, conn: any) => {
        if (err) {
          reject(err);
        } else {
          db2Pool = conn;
          currentDbType = 'db2';
          console.log('✅ DB2 connection established');
          resolve(conn);
        }
      });
    });
  } catch (error) {
    throw error;
  }
};

/**
 * Initialize SQLite connection
 */
const initializeSQLite = async (): Promise<Database> => {
  try {
    // Ensure data directory exists
    const dataDir = path.dirname(databaseConfig.sqlite.filename);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Open SQLite database
    db = await open({
      filename: databaseConfig.sqlite.filename,
      driver: sqlite3.Database
    });

    currentDbType = 'sqlite';
    console.log('✅ SQLite connection established');

    // Initialize schema
    await initializeSchema();

    return db;
  } catch (error) {
    throw error;
  }
};

/**
 * Initialize database connection
 * Priority: DB2 -> SQLite (fallback)
 */
export const initializeDatabase = async (): Promise<Database | any> => {
  // Return existing connection if available
  if (db || db2Pool) {
    return db || db2Pool;
  }

  console.log('🔍 Checking database configuration...');

  // Try DB2 first if configuration is available
  if (isDB2ConfigAvailable()) {
    console.log('📊 DB2 configuration found. Attempting DB2 connection...');
    try {
      const connection = await initializeDB2();
      console.log('✅ Using IBM DB2 database (Production Mode)');
      return connection;
    } catch (error) {
      console.warn('⚠️  DB2 connection failed:', error instanceof Error ? error.message : error);
      console.log('🔄 Falling back to SQLite...');
    }
  } else {
    console.log('ℹ️  DB2 configuration not found. Using SQLite (POC Mode)');
  }

  // Fallback to SQLite
  try {
    const connection = await initializeSQLite();
    console.log('✅ Using SQLite database (POC Mode)');
    return connection;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    throw error;
  }
};

/**
 * Initialize database schema
 */
const initializeSchema = async (): Promise<void> => {
  if (!db) {
    throw new Error('Database not initialized');
  }

  await db.exec(`
    CREATE TABLE IF NOT EXISTS PRODUCTS (
      PRID INTEGER PRIMARY KEY AUTOINCREMENT,
      PRNAME TEXT NOT NULL,
      PRDESC TEXT NOT NULL,
      PRPRICE REAL NOT NULL,
      PRQTY INTEGER NOT NULL,
      PRCAT TEXT NOT NULL,
      PRSTAT TEXT NOT NULL,
      PRCDATE TEXT DEFAULT CURRENT_TIMESTAMP,
      PRUDATE TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Check if table is empty and seed with sample data
  const count = await db.get('SELECT COUNT(*) as count FROM PRODUCTS');
  if (count.count === 0) {
    await seedDatabase();
  }

  console.log('✅ Database schema initialized');
};

/**
 * Seed database with sample data
 */
const seedDatabase = async (): Promise<void> => {
  if (!db) return;

  const sampleProducts = [
    { name: 'Laptop Pro 15', desc: 'High-performance laptop with 16GB RAM and 512GB SSD', price: 1299.99, qty: 25, cat: 'Electronics', stat: 'Active' },
    { name: 'Wireless Mouse', desc: 'Ergonomic wireless mouse with precision tracking', price: 29.99, qty: 150, cat: 'Electronics', stat: 'Active' },
    { name: 'Office Chair', desc: 'Comfortable ergonomic office chair with lumbar support', price: 249.99, qty: 40, cat: 'Home', stat: 'Active' },
    { name: 'USB-C Cable', desc: 'Durable USB-C charging cable, 6ft length', price: 12.99, qty: 200, cat: 'Electronics', stat: 'Active' },
    { name: 'Desk Lamp', desc: 'LED desk lamp with adjustable brightness', price: 39.99, qty: 75, cat: 'Home', stat: 'Active' },
    { name: 'Notebook Set', desc: 'Set of 3 premium notebooks for note-taking', price: 15.99, qty: 100, cat: 'Books', stat: 'Active' },
    { name: 'Water Bottle', desc: 'Insulated stainless steel water bottle, 32oz', price: 24.99, qty: 80, cat: 'Sports', stat: 'Active' },
    { name: 'Headphones', desc: 'Noise-cancelling over-ear headphones', price: 199.99, qty: 35, cat: 'Electronics', stat: 'Active' },
    { name: 'Backpack', desc: 'Durable laptop backpack with multiple compartments', price: 59.99, qty: 60, cat: 'Other', stat: 'Active' },
    { name: 'Keyboard', desc: 'Mechanical keyboard with RGB backlighting', price: 89.99, qty: 45, cat: 'Electronics', stat: 'Active' }
  ];

  const stmt = await db.prepare(`
    INSERT INTO PRODUCTS (PRNAME, PRDESC, PRPRICE, PRQTY, PRCAT, PRSTAT)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const product of sampleProducts) {
    await stmt.run(product.name, product.desc, product.price, product.qty, product.cat, product.stat);
  }

  await stmt.finalize();
  console.log('✅ Database seeded with sample data');
};

/**
 * Get database instance
 */
export const getDatabase = (): Database | any => {
  if (!db && !db2Pool) {
    throw new Error('Database not initialized. Call initializeDatabase() first.');
  }
  return db || db2Pool;
};

/**
 * Get current database type
 */
export const getDatabaseType = (): DatabaseType => {
  return currentDbType;
};

/**
 * Execute query (works with both DB2 and SQLite)
 */
export const executeQuery = async (query: string, params: any[] = []): Promise<any> => {
  if (currentDbType === 'db2' && db2Pool) {
    return new Promise((resolve, reject) => {
      db2Pool.query(query, params, (err: any, result: any) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  } else if (currentDbType === 'sqlite' && db) {
    return await db.all(query, params);
  } else {
    throw new Error('No database connection available');
  }
};

/**
 * Close database connection
 */
export const closeDatabase = async (): Promise<void> => {
  if (db2Pool) {
    await new Promise<void>((resolve) => {
      db2Pool.close(() => {
        db2Pool = null;
        console.log('✅ DB2 connection closed');
        resolve();
      });
    });
  }

  if (db) {
    await db.close();
    db = null;
    console.log('✅ SQLite connection closed');
  }
};


