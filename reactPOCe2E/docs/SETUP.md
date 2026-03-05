# Setup Guide - reactPOCE2E

Complete setup guide for the Product Management System POC application.

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Installation Steps](#installation-steps)
3. [Database Setup](#database-setup)
4. [Environment Configuration](#environment-configuration)
5. [Running the Application](#running-the-application)
6. [Verification](#verification)

## System Requirements

### Required
- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **Operating System**: Windows, macOS, or Linux

### Optional (for Production)
- **IBM DB2**: Access to IBM i system with DB2 database
- **Profound.js**: License and installation
- **IBM i**: Access credentials

## Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd "c:\Profound DemoApp\reactPOCE2E"
```

### Step 2: Install Dependencies

**Option A: Install All (Recommended)**
```bash
npm run install:all
```

**Option B: Install Manually**
```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

### Step 3: Verify Installation

```bash
# Check Node.js version
node --version  # Should be >= 18.0.0

# Check npm version
npm --version   # Should be >= 9.0.0

# List installed packages
npm list --depth=0
```

## Database Setup

### Option 1: SQLite (POC Mode - Default)

SQLite is configured by default and requires no additional setup.

1. The database file will be created automatically at: `server/data/products.db`
2. Schema will be initialized on first run
3. Sample data will be inserted automatically

### Option 2: IBM DB2 (Production Mode)

1. **Obtain DB2 Credentials**
   - Database name
   - Hostname/IP address
   - Port (default: 50000)
   - Username
   - Password

2. **Install IBM DB2 Driver** (Optional)
   ```bash
   cd server
   npm install ibm_db
   ```

3. **Configure Environment** (see next section)

## Environment Configuration

### Server Configuration

1. **Copy example file**
   ```bash
   cd server
   cp .env.example .env
   ```

2. **Edit `.env` file**

   **For SQLite (POC Mode):**
   ```env
   NODE_ENV=development
   PORT=3001
   SQLITE_FILENAME=./data/products.db
   CORS_ORIGIN=http://localhost:3000
   ```

   **For DB2 (Production Mode):**
   ```env
   NODE_ENV=production
   PORT=3001
   
   # DB2 Configuration
   DB2_DATABASE=MYDB
   DB2_HOST=ibmi.company.com
   DB2_PORT=50000
   DB2_USER=dbuser
   DB2_PASSWORD=dbpassword
   
   CORS_ORIGIN=http://localhost:3000
   ```

   **For Profound.js Integration:**
   ```env
   PROFOUNDJS_ENABLED=true
   PROFOUNDJS_PORT=8081
   
   IBMI_HOST=ibmi.company.com
   IBMI_USER=ibmiuser
   IBMI_PASSWORD=ibmipassword
   IBMI_LIBRARY=MYLIB
   ```

### Client Configuration

1. **Copy example file**
   ```bash
   cd client
   cp .env.example .env
   ```

2. **Edit `.env` file**
   ```env
   REACT_APP_API_URL=http://localhost:3001/api
   REACT_APP_API_TIMEOUT=30000
   ```

## Running the Application

### Development Mode

**Run Both Client and Server:**
```bash
npm run dev
```

**Run Client Only:**
```bash
npm run dev:client
# Access at: http://localhost:3000
```

**Run Server Only:**
```bash
npm run dev:server
# API at: http://localhost:3001
```

### Production Mode

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the server**
   ```bash
   npm start
   ```

## Verification

### 1. Check Server Health

```bash
curl http://localhost:3001/api/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2026-02-19T...",
  "database": "connected",
  "databaseType": "sqlite"
}
```

### 2. Check API Endpoints

```bash
# Get products
curl http://localhost:3001/api/products

# Expected: JSON array of products
```

### 3. Access Frontend

1. Open browser: http://localhost:3000
2. You should see the Product Management System
3. Black background with orange accents
4. Product list should load

### 4. Test CRUD Operations

1. **Create**: Click "Add Product" button
2. **Read**: View products in the table
3. **Update**: Click edit icon on a product
4. **Delete**: Click delete icon on a product

## Troubleshooting

### Port Already in Use

```bash
# Change port in server/.env
PORT=3002

# Change proxy in client/package.json
"proxy": "http://localhost:3002"
```

### Database Connection Error

**SQLite:**
- Check `server/data/` directory exists
- Verify write permissions

**DB2:**
- Verify credentials in `.env`
- Check network connectivity
- Review server logs: `server/logs/`

### Module Not Found

```bash
# Clear and reinstall
rm -rf node_modules
npm run install:all
```

### Build Errors

```bash
# Clear TypeScript cache
rm -rf client/node_modules/.cache
rm -rf server/dist

# Rebuild
npm run build
```

## Next Steps

1. Review [Migration Guide](./MIGRATION_GUIDE.md)
2. Explore the [Production Migration Strategy](../../reactPocApp/PRODUCTION_MIGRATION_STRATEGY.html)
3. Start migrating your Profound UI screens

## Support

For additional help:
- Check server logs: `server/logs/`
- Review browser console for client errors
- Verify environment variables are set correctly

