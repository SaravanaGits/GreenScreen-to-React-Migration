# Quick Start Guide - reactPOCE2E

Get up and running in 5 minutes!

## 🚀 Quick Setup

### 1. Install Dependencies (2 minutes)

```bash
cd "c:\Profound DemoApp\reactPOCE2E"
npm run install:all
```

### 2. Configure Environment (1 minute)

**Server:**
```bash
cd server
cp .env.example .env
```

**Client:**
```bash
cd client
cp .env.example .env
```

> **Note**: Default configuration uses SQLite (no additional setup needed)

### 3. Run the Application (1 minute)

```bash
# From root directory
npm run dev
```

This will start:
- **Backend API**: http://localhost:3001
- **Frontend App**: http://localhost:3000

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

You should see the **Product Management System** with:
- ✅ Black background (#121212)
- ✅ Orange accents (#FF9800)
- ✅ Product list with sample data
- ✅ Add/Edit/Delete functionality

## 🎯 What You Get

### Features
- ✅ Complete CRUD operations for products
- ✅ Search and filter functionality
- ✅ Pagination support
- ✅ Responsive design
- ✅ Black and orange theme
- ✅ Functional React components
- ✅ TypeScript throughout
- ✅ Material-UI components

### Database
- ✅ SQLite (default - auto-configured)
- ✅ DB2 support (configure in .env)
- ✅ Automatic fallback mechanism

### Migration Tools
- ✅ JSON parser for Profound UI screens
- ✅ Template generator for React components
- ✅ Automated migration scripts

## 📦 Project Structure

```
reactPOCE2E/
├── client/          # React frontend (Port 3000)
├── server/          # Express backend (Port 3001)
├── shared/          # Shared types and utilities
├── scripts/         # Migration tools
├── profound-ui-screens/  # Profound UI JSON files
└── docs/            # Documentation
```

## 🔧 Common Commands

```bash
# Development
npm run dev              # Run both client and server
npm run dev:client       # Run client only
npm run dev:server       # Run server only

# Build
npm run build            # Build both
npm run build:client     # Build client only
npm run build:server     # Build server only

# Migration
npm run migrate          # Migrate single screen
npm run migrate:all      # Migrate all screens

# Production
npm start                # Start production server
```

## 🧪 Test the Application

### 1. Create a Product
1. Click **"Add Product"** button
2. Fill in the form:
   - Product Name: "Test Product"
   - Description: "This is a test product"
   - Price: 99.99
   - Quantity: 10
   - Category: "Electronics"
   - Status: "Active"
3. Click **"Create"**

### 2. Search Products
1. Enter search term in search box
2. Select category filter
3. Select status filter
4. Click **"Search"**

### 3. Edit a Product
1. Click the **edit icon** (orange pencil)
2. Modify fields
3. Click **"Update"**

### 4. Delete a Product
1. Click the **delete icon** (red trash)
2. Confirm deletion

## 🎨 Theme Verification

Check that you see:
- **Background**: Deep black (#121212)
- **Cards/Papers**: Dark gray (#1E1E1E)
- **Primary buttons**: Orange (#FF9800)
- **Hover effects**: Light orange (#FFB74D)
- **Icons**: Orange accents

## 🔄 Migrate a Screen

### 1. Place Profound UI JSON file

```bash
# Copy your JSON file to:
profound-ui-screens/your-screen.json
```

### 2. Run migration

```bash
npm run migrate profound-ui-screens/your-screen.json
```

### 3. Check generated files

- React component: `client/src/components/your-screen/`
- API controller: `server/src/controllers/`
- Migration summary: `docs/migrations/`

## 🗄️ Switch to DB2

### 1. Edit server/.env

```env
DB2_DATABASE=MYDB
DB2_HOST=ibmi.company.com
DB2_PORT=50000
DB2_USER=dbuser
DB2_PASSWORD=dbpassword
```

### 2. Install DB2 driver

```bash
cd server
npm install ibm_db
```

### 3. Restart server

```bash
npm run dev:server
```

The application will automatically use DB2 if configured!

## 📚 Next Steps

1. ✅ **Explore the UI** - Test all features
2. ✅ **Review the code** - Check components and structure
3. ✅ **Read documentation** - [Setup Guide](./docs/SETUP.md)
4. ✅ **Migrate screens** - [Migration Guide](./docs/MIGRATION_GUIDE.md)
5. ✅ **Customize theme** - Modify `client/src/styles/theme.ts`

## ❓ Troubleshooting

### Port already in use?
```bash
# Change ports in:
# - server/.env (PORT=3002)
# - client/package.json (proxy)
```

### Database error?
```bash
# Check server logs
tail -f server/logs/app.log

# Verify database file
ls -la server/data/
```

### Module not found?
```bash
# Reinstall dependencies
rm -rf node_modules client/node_modules server/node_modules
npm run install:all
```

## 🎉 Success!

You now have a fully functional POC application demonstrating:
- ✅ Profound UI to React migration
- ✅ DB2 integration with SQLite fallback
- ✅ Automated migration tools
- ✅ Modern React architecture
- ✅ Black and orange theme

**Happy coding!** 🚀

