# reactPOCE2EHybrid - Setup Instructions

## 🚀 Complete Setup Guide

Follow these steps to set up the reactPOCE2EHybrid application for 300 greenscreen migration.

---

## Step 1: Copy Remaining Files from reactPOCE2E

Since reactPOCE2EHybrid is a replica of reactPOCE2E with migration enhancements, you need to copy the following files:

### Server Files to Copy

```powershell
# Navigate to Profound DemoApp directory
cd "c:\Profound DemoApp"

# Copy middleware files
Copy-Item reactPOCE2E\server\src\middleware\*.ts reactPOCE2EHybrid\server\src\middleware\

# Copy repository files
Copy-Item reactPOCE2E\server\src\repositories\*.ts reactPOCE2EHybrid\server\src\repositories\

# Copy service files
Copy-Item reactPOCE2E\server\src\services\*.ts reactPOCE2EHybrid\server\src\services\

# Copy controller files
Copy-Item reactPOCE2E\server\src\controllers\*.ts reactPOCE2EHybrid\server\src\controllers\

# Copy route files
Copy-Item reactPOCE2E\server\src\routes\*.ts reactPOCE2EHybrid\server\src\routes\

# Copy utils files
Copy-Item reactPOCE2E\server\src\utils\*.ts reactPOCE2EHybrid\server\src\utils\

# Copy config files (if any missing)
Copy-Item reactPOCE2E\server\src\config\*.ts reactPOCE2EHybrid\server\src\config\
```

### Client Files to Copy

```powershell
# Copy all client source files
Copy-Item -Recurse reactPOCE2E\client\src\* reactPOCE2EHybrid\client\src\

# Copy public files
Copy-Item -Recurse reactPOCE2E\client\public\* reactPOCE2EHybrid\client\public\
```

### Shared Files to Copy

```powershell
# Copy shared types
Copy-Item -Recurse reactPOCE2E\shared\* reactPOCE2EHybrid\shared\
```

---

## Step 2: Install Dependencies

```powershell
cd reactPOCE2EHybrid

# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install

# Return to root
cd ..
```

---

## Step 3: Verify Setup

```powershell
# Check if all package.json files exist
dir package.json
dir client\package.json
dir server\package.json

# Check if node_modules were created
dir node_modules
dir client\node_modules
dir server\node_modules
```

---

## Step 4: Start Development Servers

```powershell
# From root directory
npm run dev
```

**Expected Output:**
```
[0] 🚀 Server Started Successfully!
[0] 🌐 Server URL: http://localhost:3001
[1] webpack compiled successfully
[1] Local: http://localhost:3000
```

---

## Step 5: Test the Application

### Test Health Endpoint

```powershell
# Open new PowerShell window
curl http://localhost:3001/api/health
```

**Expected Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-03-05T...",
  "database": "connected"
}
```

### Test in Browser

```powershell
# Open browser
start http://localhost:3000
```

You should see the Product Management screen with:
- Black background (#121212)
- Orange theme (#FF9800)
- Search functionality
- Product grid

---

## Step 6: Test Migration Tool

### Create a Sample Profound UI JSON

```powershell
# Create a test JSON file
New-Item -Path profound-ui-screens\test-screen.json -ItemType File
```

Add this content to `test-screen.json`:

```json
{
  "screen": {
    "record format name": "TESTSCR",
    "title": "Test Screen",
    "items": [
      {
        "id": "CUSTNO",
        "field type": "textbox",
        "value": "Customer Number",
        "data type": "char",
        "length": 6,
        "required": true
      },
      {
        "id": "CUSTNAME",
        "field type": "textbox",
        "value": "Customer Name",
        "data type": "char",
        "length": 30
      },
      {
        "id": "SUBMIT",
        "field type": "button",
        "value": "Submit"
      }
    ]
  }
}
```

### Run Migration

```powershell
npm run migrate:single -- --file=profound-ui-screens/test-screen.json
```

**Expected Output:**
```
🚀 Starting Screen Migration
📄 Reading Profound UI JSON: profound-ui-screens/test-screen.json
✅ Parsed screen: Test Screen (TESTSCR)
⚛️  Generating React component...
✅ Created: client/src/components/migrated/Testscr/Testscr.tsx
📝 Generating TypeScript types...
✅ Created: shared/types/testscr.types.ts
🔌 Generating API controller...
✅ Created: server/src/controllers/testscr.controller.ts
✅ Migration Completed Successfully!
```

---

## Step 7: Verify Generated Files

```powershell
# Check generated component
dir client\src\components\migrated\Testscr\

# Check generated types
dir shared\types\testscr.types.ts

# Check generated controller
dir server\src\controllers\testscr.controller.ts

# Check migration log
dir migration-logs\
```

---

## Troubleshooting

### Issue: Port 3001 Already in Use

```powershell
# Find process using port 3001
netstat -ano | findstr :3001

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

### Issue: Database Not Initialized

```powershell
# Check if data directory exists
dir server\data\

# If missing, create it
mkdir server\data

# Restart server
npm run dev
```

### Issue: Module Not Found

```powershell
# Reinstall dependencies
cd server
Remove-Item -Recurse node_modules
npm install

cd ../client
Remove-Item -Recurse node_modules
npm install

cd ..
npm install
```

---

## Next Steps

1. ✅ Read the [Developer Daily Migration Guide](docs/guides/DEVELOPER_DAILY_MIGRATION_GUIDE.md)
2. ✅ Export your first real greenscreen from Profound UI
3. ✅ Run the migration tool
4. ✅ Review and customize generated code
5. ✅ Test in browser
6. ✅ Commit to Git

---

## Daily Workflow Summary

```powershell
# Morning
cd "c:\Profound DemoApp\reactPOCE2EHybrid"
git pull origin main
npm run dev

# Export JSON from Profound UI (browser)
# http://localhost:8081/profoundui/ide

# Migrate screen
npm run migrate:single -- --file=profound-ui-screens/custinq.json

# Test in browser
# http://localhost:3000

# End of day
git add .
git commit -m "feat: migrate CUSTINQ screen"
git push origin feature/migration-batch-5
npm run migrate:report
```

---

## Support

If you encounter any issues:
1. Check the [Troubleshooting Guide](docs/guides/DEVELOPER_DAILY_MIGRATION_GUIDE.md#troubleshooting)
2. Review migration logs in `migration-logs/`
3. Contact the tech lead

---

**Setup Complete! 🎉**


