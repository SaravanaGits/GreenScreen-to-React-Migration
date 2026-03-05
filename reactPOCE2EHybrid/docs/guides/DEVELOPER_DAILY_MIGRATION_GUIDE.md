# Developer Daily Migration Guide
## 300 Greenscreen to React Migration - Daily Workflow

---

**Version:** 1.0  
**Last Updated:** March 5, 2026  
**Target:** Developers working on greenscreen migration project

---

## Table of Contents

1. [Daily Workflow Overview](#daily-workflow-overview)
2. [Morning Setup](#morning-setup)
3. [Screen Migration Process](#screen-migration-process)
4. [Testing & Validation](#testing--validation)
5. [End of Day Checklist](#end-of-day-checklist)
6. [Troubleshooting](#troubleshooting)
7. [Terminal Commands Reference](#terminal-commands-reference)

---

## Daily Workflow Overview

### Migration Velocity Target
- **Per Developer:** 2-3 screens per day
- **Team of 5:** 10-15 screens per day
- **300 Screens:** ~20-30 working days

### Daily Schedule
```
09:00 - 09:30  Morning setup & sync
09:30 - 12:00  Screen migration (1-2 screens)
12:00 - 13:00  Lunch break
13:00 - 16:00  Screen migration (1-2 screens)
16:00 - 17:00  Testing, validation, commit
17:00 - 17:30  Daily standup & planning
```

---

## Morning Setup

### Step 1: Navigate to Project Directory

```powershell
# Open PowerShell or Command Prompt
cd "c:\Profound DemoApp\reactPOCE2EHybrid"
```

### Step 2: Pull Latest Changes

```powershell
# Get latest code from repository
git pull origin main

# Check current branch
git branch

# If working on feature branch
git checkout feature/migration-batch-5
git pull origin feature/migration-batch-5
```

### Step 3: Install Dependencies (if needed)

```powershell
# Only if package.json changed
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

### Step 4: Start Development Servers

```powershell
# Start both client and server
npm run dev
```

**Expected Output:**
```
[0] 🚀 Server Started Successfully!
[0] 🌐 Server URL: http://localhost:3001
[1] webpack compiled successfully
[1] Local: http://localhost:3000
```

### Step 5: Verify Setup

```powershell
# Open new terminal (keep dev servers running)
# Test health endpoint
curl http://localhost:3001/api/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-03-05T09:00:00.000Z",
  "database": "connected"
}
```

---

## Screen Migration Process

### Phase 1: Export Greenscreen to JSON (Profound UI Designer)

#### Step 1: Access Profound UI Designer

```powershell
# Open browser
start http://localhost:8081/profoundui/ide
```

#### Step 2: Login to Profound UI
- **Username:** Your IBM i username
- **Password:** Your IBM i password

#### Step 3: Open Rich Display File
1. Click **File** → **Open**
2. Navigate to library: `YOURLIB`
3. Select display file: `CUSTINQ` (example)
4. Click **Open**

#### Step 4: Export as JSON
1. Click **File** → **Export** → **Export as JSON**
2. Save location: `c:\Profound DemoApp\reactPOCE2EHybrid\profound-ui-screens\`
3. Filename: `custinq.json` (lowercase, match screen name)
4. Click **Save**

#### Step 5: Verify JSON File

```powershell
# Check if file exists
dir profound-ui-screens\custinq.json

# View file content (first 20 lines)
Get-Content profound-ui-screens\custinq.json -Head 20
```

---

### Phase 2: Run Automated Migration

#### Step 1: Migrate Single Screen

```powershell
# Navigate to project root
cd "c:\Profound DemoApp\reactPOCE2EHybrid"

# Run migration tool
npm run migrate:single -- --file profound-ui-screens/custinq.json
```

**Alternative with full path:**
```powershell
ts-node scripts/migration/migrate-single-screen.ts --file profound-ui-screens/custinq.json
```

#### Step 2: Review Generated Files

The migration tool will generate:

```
✅ Generated Files:
├── client/src/components/migrated/Custinq/
│   ├── Custinq.tsx                    # Main component
│   ├── CustinqForm.tsx                # Form component
│   ├── CustinqGrid.tsx                # Grid component (if applicable)
│   └── index.ts                       # Barrel export
│
├── server/src/controllers/
│   └── custinq.controller.ts          # API controller
│
├── server/src/services/
│   └── custinq.service.ts             # Business logic
│
├── server/src/repositories/
│   └── custinq.repository.ts          # Data access
│
├── server/src/routes/
│   └── custinq.routes.ts              # API routes
│
└── shared/types/
    └── custinq.types.ts               # TypeScript types
```

#### Step 3: Check Migration Log

```powershell
# View migration log
Get-Content migration-logs\custinq-migration-$(Get-Date -Format 'yyyy-MM-dd').log
```

---

### Phase 3: Manual Customization & Business Logic

#### Step 1: Review Generated Component

```powershell
# Open in VS Code
code client/src/components/migrated/Custinq/Custinq.tsx
```

#### Step 2: Add Business Logic

The generated component is a **starting point**. You need to:

1. **Review Field Mappings**
   - Verify all fields are correctly mapped
   - Check data types match database schema
   - Validate field labels and placeholders

2. **Add Validation Rules**
   ```typescript
   // Example: Add custom validation
   const validateCustomerNumber = (value: string): string | null => {
     if (!/^\d{6}$/.test(value)) {
       return 'Customer number must be 6 digits';
     }
     return null;
   };
   ```

3. **Implement Business Logic**
   ```typescript
   // Example: Add calculated fields
   const calculateTotalAmount = () => {
     return orderLines.reduce((sum, line) => sum + line.amount, 0);
   };
   ```

4. **Add Event Handlers**
   ```typescript
   // Example: Handle button clicks
   const handleSearch = async () => {
     setLoading(true);
     try {
       const result = await apiService.searchCustomers(searchCriteria);
       setCustomers(result.data);
     } catch (error) {
       setError('Search failed');
     } finally {
       setLoading(false);
     }
   };
   ```

#### Step 3: Update API Controller

```powershell
# Open controller
code server/src/controllers/custinq.controller.ts
```

Add IBM i program calls if needed:

```typescript
// Example: Call IBM i program through Profound.js
import { profoundJSAdapter } from '../utils/profoundjs-adapter';

async getCustomerDetails(req: Request, res: Response) {
  try {
    const { customerNumber } = req.params;

    // Call IBM i program
    const result = await profoundJSAdapter.callProgram(
      'CUSTINQPGM',
      'YOURLIB',
      [customerNumber]
    );

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
```

#### Step 4: Test API Endpoint

```powershell
# Test with curl
curl http://localhost:3001/api/custinq/123456

# Or use Postman/Insomnia
# GET http://localhost:3001/api/custinq/123456
```

---

## Testing & Validation

### Step 1: Run Migration Validator

```powershell
# Validate migrated screen
npm run migrate:validate -- --screen custinq
```

**Validation Checks:**
- ✅ All fields from JSON are present in React component
- ✅ API endpoints are accessible
- ✅ Database queries are valid
- ✅ TypeScript types are correct
- ✅ No console errors

### Step 2: Manual Testing in Browser

```powershell
# Open browser (if not already open)
start http://localhost:3000
```

**Test Checklist:**
- [ ] Screen loads without errors
- [ ] All fields are visible and labeled correctly
- [ ] Form validation works
- [ ] Submit button triggers API call
- [ ] Data displays correctly in grid (if applicable)
- [ ] Error messages display properly
- [ ] Loading states work
- [ ] Navigation works

### Step 3: Test with Real Data

```powershell
# If using DB2, test with real IBM i data
# If using SQLite, seed test data

# Seed test data (SQLite)
npm run seed:custinq
```

### Step 4: Cross-Browser Testing

Test in:
- ✅ Chrome (primary)
- ✅ Edge
- ✅ Firefox (if required)

### Step 5: Run Automated Tests

```powershell
# Run unit tests
npm run test:client

# Run specific test
npm test -- Custinq.test.tsx
```

---

## End of Day Checklist

### Step 1: Generate Migration Report

```powershell
# Generate daily report
npm run migrate:report -- --date $(Get-Date -Format 'yyyy-MM-dd')
```

**Report includes:**
- Screens migrated today
- Total screens migrated
- Remaining screens
- Issues encountered
- Time spent per screen

### Step 2: Commit Changes

```powershell
# Check status
git status

# Add migrated files
git add client/src/components/migrated/Custinq/
git add server/src/controllers/custinq.controller.ts
git add server/src/services/custinq.service.ts
git add server/src/repositories/custinq.repository.ts
git add server/src/routes/custinq.routes.ts
git add shared/types/custinq.types.ts
git add profound-ui-screens/custinq.json

# Commit with descriptive message
git commit -m "feat: migrate CUSTINQ screen to React

- Generated React component from Profound UI JSON
- Created API endpoints for customer inquiry
- Added validation and error handling
- Tested with sample data

Screens migrated: 1
Total progress: 45/300 (15%)"

# Push to remote
git push origin feature/migration-batch-5
```

### Step 3: Update Migration Tracker

```powershell
# Update Excel/CSV tracker
# Or update Jira/Azure DevOps tickets
```

**Tracker Fields:**
- Screen Name: CUSTINQ
- Status: Completed
- Developer: Your Name
- Date Completed: 2026-03-05
- Time Spent: 3 hours
- Issues: None
- Notes: Added custom validation for customer number

### Step 4: Stop Development Servers

```powershell
# In terminal where npm run dev is running
# Press Ctrl+C

# Confirm shutdown
Y
```

---

## Troubleshooting

### Issue 1: Migration Tool Fails

**Error:** `Cannot find module 'profoundui-parser'`

**Solution:**
```powershell
# Reinstall dependencies
npm install
cd server && npm install
cd ..
```

---

### Issue 2: Port Already in Use

**Error:** `Port 3001 is already in use`

**Solution:**
```powershell
# Find process using port 3001
netstat -ano | findstr :3001

# Kill process (replace PID with actual process ID)
taskkill /PID 12345 /F

# Or change port in server/.env
# PORT=3002
```

---

### Issue 3: Database Connection Failed

**Error:** `Database not initialized`

**Solution:**
```powershell
# Check database file exists
dir server\data\products.db

# If missing, reinitialize
cd server
npm run init:db
cd ..
```

---

### Issue 4: Generated Component Has Errors

**Error:** TypeScript compilation errors

**Solution:**
```powershell
# Check migration log for warnings
Get-Content migration-logs\custinq-migration-*.log

# Manually fix TypeScript errors
code client/src/components/migrated/Custinq/Custinq.tsx

# Common fixes:
# - Add missing imports
# - Fix type definitions
# - Add null checks
```

---

### Issue 5: API Endpoint Returns 404

**Error:** `Cannot GET /api/custinq`

**Solution:**
```powershell
# Check if routes are registered
code server/src/routes/index.ts

# Add route if missing:
# import custinqRoutes from './custinq.routes';
# router.use('/custinq', custinqRoutes);

# Restart server
# Ctrl+C in dev terminal, then npm run dev
```

---

## Terminal Commands Reference

### Project Navigation

```powershell
# Navigate to project root
cd "c:\Profound DemoApp\reactPOCE2EHybrid"

# Navigate to client
cd client

# Navigate to server
cd server

# Go back to root
cd ..
```

### Development Servers

```powershell
# Start both client and server
npm run dev

# Start only server
npm run dev:server

# Start only client
npm run dev:client

# Build for production
npm run build
```

### Migration Commands

```powershell
# Migrate single screen
npm run migrate:single -- --file profound-ui-screens/custinq.json

# Migrate batch of screens
npm run migrate:batch -- --folder profound-ui-screens/batch-5

# Validate migration
npm run migrate:validate -- --screen custinq

# Generate migration report
npm run migrate:report

# Rollback migration (if needed)
npm run migrate:rollback -- --screen custinq
```

### Git Commands

```powershell
# Check status
git status

# Create new branch
git checkout -b feature/migration-batch-6

# Add files
git add .

# Commit
git commit -m "feat: migrate screens batch 6"

# Push
git push origin feature/migration-batch-6

# Pull latest
git pull origin main

# Merge main into feature branch
git merge main
```

### Testing Commands

```powershell
# Run all tests
npm test

# Run client tests
npm run test:client

# Run server tests
npm run test:server

# Run specific test file
npm test -- Custinq.test.tsx

# Run tests in watch mode
npm test -- --watch
```

### Database Commands

```powershell
# Initialize database
cd server && npm run init:db

# Seed test data
npm run seed:data

# Reset database
npm run reset:db

# Backup database
npm run backup:db
```

### Utility Commands

```powershell
# Check Node version
node --version

# Check npm version
npm --version

# List installed packages
npm list --depth=0

# Update dependencies
npm update

# Clear npm cache
npm cache clean --force

# Check for outdated packages
npm outdated
```

### File Operations

```powershell
# View file content
Get-Content profound-ui-screens\custinq.json

# Search for text in files
Select-String -Path "client\src\**\*.tsx" -Pattern "CustomerNumber"

# Count lines in file
(Get-Content client\src\components\migrated\Custinq\Custinq.tsx).Count

# Copy file
Copy-Item profound-ui-screens\custinq.json profound-ui-screens\backup\

# Delete file
Remove-Item migration-logs\old-log.log
```

### Network/API Testing

```powershell
# Test API endpoint
curl http://localhost:3001/api/health

# Test with POST data
curl -X POST http://localhost:3001/api/custinq -H "Content-Type: application/json" -d "{\"customerNumber\":\"123456\"}"

# Test IBM i program call (mock mode)
curl http://localhost:3001/api/customers/123456

# Check if port is in use
netstat -ano | findstr :3001

# Test database connection
curl http://localhost:3001/api/health
```

### IBM i Program Testing

```powershell
# Test customer inquiry (returns mock data in dev mode)
curl http://localhost:3001/api/customers/123456

# Test customer update
curl -X PUT http://localhost:3001/api/customers/123456 -H "Content-Type: application/json" -d "{\"name\":\"Updated Name\",\"address\":\"New Address\"}"

# Test customer creation
curl -X POST http://localhost:3001/api/customers -H "Content-Type: application/json" -d "{\"customerNumber\":\"999999\",\"name\":\"Test Customer\"}"
```

---

## Quick Reference Card

### Daily Workflow Commands

```powershell
# 1. Morning Setup
cd "c:\Profound DemoApp\reactPOCE2EHybrid"
git pull origin main
npm run dev

# 2. Export JSON from Profound UI
# (Use browser: http://localhost:8081/profoundui/ide)

# 3. Migrate Screen
npm run migrate:single -- --file profound-ui-screens/custinq.json

# 4. Test in Browser
# (Open: http://localhost:3000)

# 5. Validate
npm run migrate:validate -- --screen custinq

# 6. Commit
git add .
git commit -m "feat: migrate CUSTINQ screen"
git push origin feature/migration-batch-5

# 7. Generate Report
npm run migrate:report
```

---

## Best Practices

### 1. Naming Conventions
- **JSON files:** lowercase, match screen name (e.g., `custinq.json`)
- **Components:** PascalCase (e.g., `Custinq.tsx`)
- **API routes:** lowercase (e.g., `/api/custinq`)
- **Git branches:** `feature/migration-batch-X`

### 2. Code Organization
- Keep generated code in `components/migrated/`
- Custom components in `components/custom/`
- Shared utilities in `shared/utils/`

### 3. Testing
- Test each screen before committing
- Use real data when possible
- Test error scenarios
- Verify loading states

### 4. Documentation
- Add comments for complex logic
- Update README if adding new features
- Document API endpoints
- Keep migration log updated

### 5. Version Control
- Commit after each screen migration
- Use descriptive commit messages
- Push daily
- Create pull requests for review

---

## Support & Resources

### Internal Resources
- **Profound.js & IBM i Integration Guide:** `docs/guides/PROFOUNDJS_IBM_I_INTEGRATION.md` ⭐ **IMPORTANT**
- **Migration Tool Docs:** `docs/architecture/MIGRATION_TOOL_ARCHITECTURE.md`
- **API Documentation:** `docs/guides/API_DOCUMENTATION.md`
- **Troubleshooting Guide:** `docs/guides/TROUBLESHOOTING.md`

### Team Contacts
- **Tech Lead:** [Name] - [Email]
- **Migration Coordinator:** [Name] - [Email]
- **DevOps Support:** [Name] - [Email]

### External Resources
- **Profound UI Docs:** https://docs.profoundlogic.com/
- **React Docs:** https://react.dev/
- **Material-UI Docs:** https://mui.com/

---

**End of Developer Daily Migration Guide**


