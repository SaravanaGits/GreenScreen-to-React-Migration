/**
 * Database Configuration
 * Manages DB2 and SQLite connection settings
 */

import path from 'path';

export interface DB2Config {
  database: string;
  hostname: string;
  port: number;
  username: string;
  password: string;
  schema: string;
  connectionPool: {
    min: number;
    max: number;
    idleTimeout: number;
    acquireTimeout: number;
  };
}

export interface SQLiteConfig {
  filename: string;
}

export interface DatabaseConfiguration {
  db2: DB2Config;
  sqlite: SQLiteConfig;
}

export const databaseConfig: DatabaseConfiguration = {
  db2: {
    database: process.env.DB2_DATABASE || 'SAMPLE',
    hostname: process.env.DB2_HOST || 'localhost',
    port: parseInt(process.env.DB2_PORT || '50000', 10),
    username: process.env.DB2_USER || 'db2admin',
    password: process.env.DB2_PASSWORD || 'password',
    schema: process.env.DB2_SCHEMA || 'PRODUCTS',
    connectionPool: {
      min: parseInt(process.env.DB2_POOL_MIN || '2', 10),
      max: parseInt(process.env.DB2_POOL_MAX || '10', 10),
      idleTimeout: parseInt(process.env.DB2_IDLE_TIMEOUT || '30000', 10),
      acquireTimeout: parseInt(process.env.DB2_ACQUIRE_TIMEOUT || '10000', 10)
    }
  },
  sqlite: {
    filename: path.join(__dirname, '../../data/products.db')
  }
};

export const getDatabaseConfig = (): DB2Config => {
  return databaseConfig.db2;
};

export const getConnectionString = (): string => {
  const config = getDatabaseConfig();
  return `DATABASE=${config.database};HOSTNAME=${config.hostname};PORT=${config.port};PROTOCOL=TCPIP;UID=${config.username};PWD=${config.password};`;
};


