# reactPOCE2EHybrid

## 300 Greenscreen to React Migration - Automated Migration Tool

This is a comprehensive hybrid application designed to migrate 300+ IBM i greenscreen applications to modern React-based web applications using automated migration tools.

---

## 🎯 Project Overview

**reactPOCE2EHybrid** combines:
- ✅ All features from **reactPOCE2E** (Product Management POC)
- ✅ **Automated Migration Tools** for batch processing 300+ screens
- ✅ **JSON Parser** to convert Profound UI screens to React components
- ✅ **Code Generators** for React components, API controllers, and TypeScript types
- ✅ **Migration Tracking** and reporting tools

---

## 📁 Project Structure

```
reactPOCE2EHybrid/
├── client/                          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/             # Reusable components
│   │   │   └── migrated/           # Auto-generated components
│   │   ├── services/               # API services
│   │   ├── hooks/                  # Custom React hooks
│   │   └── styles/                 # Theme and styles
│   └── package.json
│
├── server/                          # Node.js/Express backend
│   ├── src/
│   │   ├── config/                 # Configuration files
│   │   ├── database/               # DB2/SQLite connection
│   │   ├── controllers/            # API controllers
│   │   ├── services/               # Business logic
│   │   ├── repositories/           # Data access layer
│   │   ├── routes/                 # API routes
│   │   └── middleware/             # Express middleware
│   └── package.json
│
├── migration-tools/                 # Migration automation
│   ├── parsers/                    # JSON parsers
│   │   └── profound-parser.ts      # Profound UI JSON parser
│   ├── generators/                 # Code generators
│   │   └── react-generator.ts      # React component generator
│   ├── templates/                  # Code templates
│   ├── validators/                 # Migration validators
│   └── batch/                      # Batch processing tools
│
├── scripts/                         # Utility scripts
│   └── migration/                  # Migration scripts
│       └── migrate-single-screen.ts
│
├── profound-ui-screens/             # Profound UI JSON files
├── migration-logs/                  # Migration logs
├── migration-reports/               # Migration reports
├── shared/                          # Shared code
│   ├── types/                      # TypeScript types
│   ├── constants/                  # Constants
│   └── utils/                      # Utility functions
│
└── docs/                            # Documentation
    └── guides/
        └── DEVELOPER_DAILY_MIGRATION_GUIDE.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- IBM DB2 (optional, SQLite fallback included)
- Profound UI Designer (for JSON export)

### Installation

```powershell
# Navigate to project directory
cd "c:\Profound DemoApp\reactPOCE2EHybrid"

# Install all dependencies
npm run setup

# Or install manually
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

### Start Development Servers

```powershell
# Start both client and server
npm run dev
```

This will start:
- **React Dev Server:** http://localhost:3000
- **Express API Server:** http://localhost:3001

---

## 📖 Developer Guide

For detailed daily migration workflow, see:
**[Developer Daily Migration Guide](docs/guides/DEVELOPER_DAILY_MIGRATION_GUIDE.md)**

### Quick Migration Workflow

1. **Export JSON from Profound UI**
   ```powershell
   # Open Profound UI Designer
   start http://localhost:8081/profoundui/ide
   # Export screen as JSON to profound-ui-screens/
   ```

2. **Run Migration Tool**
   ```powershell
   npm run migrate:single -- --file=profound-ui-screens/custinq.json
   ```

3. **Review Generated Files**
   - React Component: `client/src/components/migrated/Custinq/`
   - API Controller: `server/src/controllers/custinq.controller.ts`
   - TypeScript Types: `shared/types/custinq.types.ts`

4. **Test in Browser**
   ```powershell
   # Open http://localhost:3000
   ```

5. **Validate Migration**
   ```powershell
   npm run migrate:validate -- --screen custinq
   ```

6. **Commit Changes**
   ```powershell
   git add .
   git commit -m "feat: migrate CUSTINQ screen"
   git push
   ```

---

## 🎨 Theme

- **Primary Color:** Mild Orange (#FF9800)
- **Background:** Black (#121212)
- **Text:** White (#FFFFFF)
- **Material-UI** components with custom theme

---

## 🗄️ Database

- **Production:** IBM DB2
- **Development/POC:** SQLite (automatic fallback)
- **Auto-seeding:** 10 sample products on first run

---

## 📊 Migration Progress Tracking

```powershell
# Generate daily report
npm run migrate:report

# View migration logs
Get-Content migration-logs\*.log
```

---

## 🧪 Testing

```powershell
# Run all tests
npm test

# Run client tests
npm run test:client

# Run server tests
npm run test:server
```

---

## 📝 Available Scripts

### Root Level
- `npm run dev` - Start both client and server
- `npm run build` - Build for production
- `npm run migrate:single` - Migrate single screen
- `npm run migrate:batch` - Migrate batch of screens
- `npm run migrate:validate` - Validate migration
- `npm run migrate:report` - Generate migration report

### Client
- `npm start` - Start React dev server
- `npm run build` - Build for production
- `npm test` - Run tests

### Server
- `npm run dev` - Start with hot reload
- `npm run build` - Compile TypeScript
- `npm start` - Start production server

---

## 🔧 Configuration

### Environment Variables

**Server (.env)**
```
PORT=3001
HOST=localhost
DB2_DATABASE=MYDB
DB2_HOST=ibmi.company.com
DB2_USER=dbuser
DB2_PASSWORD=dbpassword
```

**Client (.env)**
```
REACT_APP_API_URL=http://localhost:3001/api
PORT=3000
```

---

## 🔗 IBM i Integration (Profound.js)

This application includes **Profound.js adapter** for calling IBM i programs (RPG/COBOL).

### Mock Mode (Development)
- Enabled by default (`PROFOUNDJS_MOCK_MODE=true`)
- Returns hardcoded realistic data
- No IBM i connection required
- Perfect for local development

### Real Mode (Production)
- Set `PROFOUNDJS_ENABLED=true` and `PROFOUNDJS_MOCK_MODE=false`
- Connects to actual IBM i system
- Calls real RPG/COBOL programs

### Example: Test Customer Inquiry

```powershell
# Test customer inquiry (returns mock data in dev mode)
curl http://localhost:3001/api/customers/123456

# Response:
{
  "success": true,
  "data": {
    "customerNumber": "123456",
    "name": "ACME Corporation",
    "balance": 12500.50
  },
  "mockMode": true
}
```

**For detailed IBM i integration guide, see:**
[Profound.js & IBM i Integration Guide](docs/guides/PROFOUNDJS_IBM_I_INTEGRATION.md)

---

## 📚 Documentation

- **[Developer Daily Migration Guide](docs/guides/DEVELOPER_DAILY_MIGRATION_GUIDE.md)** ⭐ **START HERE**
- **[Profound.js & IBM i Integration Guide](docs/guides/PROFOUNDJS_IBM_I_INTEGRATION.md)** ⭐ **IMPORTANT**
- [Migration Tool Architecture](docs/architecture/MIGRATION_TOOL_ARCHITECTURE.md)
- [API Documentation](docs/guides/API_DOCUMENTATION.md)

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/migration-batch-X`
2. Make changes and test
3. Commit: `git commit -m "feat: migrate screens X-Y"`
4. Push: `git push origin feature/migration-batch-X`
5. Create Pull Request

---

## 📞 Support

- **Tech Lead:** [Name] - [Email]
- **Migration Coordinator:** [Name] - [Email]

---

## 📄 License

ISC


