# Product Management System - E2E POC Application

A complete end-to-end proof-of-concept application demonstrating migration from Profound UI greenscreen applications to modern React-based web applications using Profound.js and IBM DB2.

## 🎨 Theme

- **Primary Color**: Mild Orange (#FF9800, #FFB74D)
- **Background**: Black (#121212, #1E1E1E)
- **Design**: Material-UI Dark Theme

## 🏗️ Architecture

### Technology Stack

**Frontend:**
- React 18 with TypeScript
- Material-UI (MUI) v5
- Axios for API communication
- Functional components with React Hooks

**Backend:**
- Node.js with Express
- TypeScript
- IBM DB2 (Production) with SQLite fallback (POC)
- Profound.js integration for IBM i connectivity

**Database Priority:**
1. **IBM DB2** (Primary - Production)
2. **SQLite** (Fallback - POC/Development)

## 📁 Folder Structure

```
reactPOCE2E/
├── client/                    # React frontend application
│   ├── public/               # Static files
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── common/      # Reusable components
│   │   │   └── products/    # Product-specific components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API services
│   │   ├── styles/          # Theme and styles
│   │   ├── App.tsx          # Main App component
│   │   └── index.tsx        # Entry point
│   └── package.json
│
├── server/                    # Node.js backend application
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/     # Request handlers
│   │   ├── database/        # Database connection
│   │   ├── middleware/      # Express middleware
│   │   ├── repositories/    # Data access layer
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utilities (parsers, adapters)
│   │   └── server.ts        # Server entry point
│   ├── data/                # SQLite database files
│   └── package.json
│
├── shared/                    # Shared code between client and server
│   ├── types/               # TypeScript interfaces
│   ├── constants/           # Shared constants
│   └── utils/               # Shared utilities
│
├── scripts/                   # Migration and utility scripts
│   └── migrate-screen.ts    # Screen migration tool
│
├── profound-ui-screens/       # Profound UI JSON files
│   └── product-management.json
│
├── docs/                      # Documentation
│   └── migrations/          # Migration summaries
│
└── package.json              # Root package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- (Optional) IBM DB2 database access
- (Optional) Profound.js license

### Installation

1. **Clone the repository**
   ```bash
   cd "c:\Profound DemoApp\reactPOCE2E"
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**

   **Server (.env):**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your configuration
   ```

   **Client (.env):**
   ```bash
   cd client
   cp .env.example .env
   # Edit .env with your configuration
   ```

### Running the Application

**Development Mode (Both Client and Server):**
```bash
npm run dev
```

**Run Client Only:**
```bash
npm run dev:client
```

**Run Server Only:**
```bash
npm run dev:server
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## 🗄️ Database Configuration

### Option 1: IBM DB2 (Production)

Configure in `server/.env`:
```env
DB2_DATABASE=MYDB
DB2_HOST=ibmi.company.com
DB2_PORT=50000
DB2_USER=dbuser
DB2_PASSWORD=dbpassword
```

### Option 2: SQLite (POC/Development)

SQLite is used automatically if DB2 configuration is not available.
```env
SQLITE_FILENAME=./data/products.db
```

The application will automatically:
1. Check for DB2 configuration
2. Attempt DB2 connection if configured
3. Fall back to SQLite if DB2 is unavailable

## 🔄 Screen Migration

### Migrate a Single Screen

```bash
npm run migrate profound-ui-screens/product-management.json
```

### Migrate All Screens

```bash
npm run migrate:all
```

### Migration Process

1. Place Profound UI JSON files in `profound-ui-screens/` directory
2. Run migration command
3. Generated files:
   - React component in `client/src/components/`
   - API controller in `server/src/controllers/`
   - Migration summary in `docs/migrations/`

## 📦 Key Features

### ✅ Functional Components Only
- All React components use functional approach
- React Hooks (useState, useEffect, useCallback)
- No class-based components

### ✅ Database Flexibility
- Priority-based connection (DB2 → SQLite)
- Automatic fallback mechanism
- Conditional database adapter

### ✅ Profound.js Integration
- Adapter pattern for IBM i connectivity
- Dynamic import (only when enabled)
- Session management

### ✅ Scalable Migration Tools
- JSON parser for Profound UI screens
- Template generator for React components
- Automated API controller generation

### ✅ Black and Orange Theme
- Material-UI dark theme
- Consistent color scheme
- Professional UI/UX

## 🛠️ Development Tools

### JSON Parser
Parses Profound UI JSON files and extracts:
- Screen metadata
- Field definitions
- Grid configurations
- Button actions
- Database schema

### Template Generator
Generates:
- React functional components
- TypeScript interfaces
- API controllers
- Service layer code

## 📚 API Endpoints

```
GET    /api/products              # Get all products (with filters)
GET    /api/products/:id          # Get product by ID
POST   /api/products              # Create new product
PUT    /api/products/:id          # Update product
DELETE /api/products/:id          # Delete product
GET    /api/health                # Health check
```

## 🧪 Testing

```bash
# Run client tests
cd client && npm test

# Run server tests
cd server && npm test
```

## 📦 Building for Production

```bash
# Build both client and server
npm run build

# Build client only
npm run build:client

# Build server only
npm run build:server
```

## 🚀 Deployment

1. Build the application
2. Configure production environment variables
3. Set up DB2 connection
4. Deploy server to Node.js hosting
5. Deploy client to static hosting (or serve from Express)

## 📖 Documentation

- [Production Migration Strategy](../reactPocApp/PRODUCTION_MIGRATION_STRATEGY.html)
- [Setup Guide](./docs/SETUP.md)
- [Migration Guide](./docs/MIGRATION_GUIDE.md)

## 🔧 Troubleshooting

### DB2 Connection Issues
- Verify DB2 credentials in `.env`
- Check network connectivity to IBM i
- Review server logs for connection errors
- Application will fall back to SQLite automatically

### Profound.js Issues
- Ensure Profound.js is installed: `npm install profoundjs`
- Verify IBM i credentials
- Check `PROFOUNDJS_ENABLED=true` in `.env`

### Build Issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear build cache: `npm run clean`
- Verify Node.js version: `node --version`

## 📝 License

MIT

## 👥 Support

For questions or issues, please contact your development team.

---

**Built with ❤️ using React, TypeScript, and Profound.js**

