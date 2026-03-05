# PowerShell Script to Copy Files from reactPOCE2E to reactPOCE2EHybrid
# This script copies all necessary files from the original POC to the Hybrid version

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Copying Files from reactPOCE2E to reactPOCE2EHybrid" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

$sourceRoot = "c:\Profound DemoApp\reactPOCE2E"
$destRoot = "c:\Profound DemoApp\reactPOCE2EHybrid"

# Check if source exists
if (-not (Test-Path $sourceRoot)) {
    Write-Host "ERROR: Source directory not found: $sourceRoot" -ForegroundColor Red
    exit 1
}

# Server Files
Write-Host "Copying Server Files..." -ForegroundColor Yellow

# Middleware
Write-Host "  - Middleware..." -ForegroundColor Gray
Copy-Item "$sourceRoot\server\src\middleware\*.ts" "$destRoot\server\src\middleware\" -Force -ErrorAction SilentlyContinue

# Repositories
Write-Host "  - Repositories..." -ForegroundColor Gray
Copy-Item "$sourceRoot\server\src\repositories\*.ts" "$destRoot\server\src\repositories\" -Force -ErrorAction SilentlyContinue

# Services
Write-Host "  - Services..." -ForegroundColor Gray
Copy-Item "$sourceRoot\server\src\services\*.ts" "$destRoot\server\src\services\" -Force -ErrorAction SilentlyContinue

# Controllers
Write-Host "  - Controllers..." -ForegroundColor Gray
Copy-Item "$sourceRoot\server\src\controllers\*.ts" "$destRoot\server\src\controllers\" -Force -ErrorAction SilentlyContinue

# Routes
Write-Host "  - Routes..." -ForegroundColor Gray
Copy-Item "$sourceRoot\server\src\routes\*.ts" "$destRoot\server\src\routes\" -Force -ErrorAction SilentlyContinue

# Utils
Write-Host "  - Utils..." -ForegroundColor Gray
Copy-Item "$sourceRoot\server\src\utils\*.ts" "$destRoot\server\src\utils\" -Force -ErrorAction SilentlyContinue

# Validators
Write-Host "  - Validators..." -ForegroundColor Gray
Copy-Item "$sourceRoot\server\src\validators\*.ts" "$destRoot\server\src\validators\" -Force -ErrorAction SilentlyContinue

Write-Host "✅ Server files copied`n" -ForegroundColor Green

# Client Files
Write-Host "Copying Client Files..." -ForegroundColor Yellow

# Components
Write-Host "  - Components..." -ForegroundColor Gray
if (Test-Path "$sourceRoot\client\src\components") {
    Copy-Item "$sourceRoot\client\src\components\*" "$destRoot\client\src\components\" -Recurse -Force -ErrorAction SilentlyContinue
}

# Services
Write-Host "  - Services..." -ForegroundColor Gray
if (Test-Path "$sourceRoot\client\src\services") {
    Copy-Item "$sourceRoot\client\src\services\*" "$destRoot\client\src\services\" -Recurse -Force -ErrorAction SilentlyContinue
}

# Hooks
Write-Host "  - Hooks..." -ForegroundColor Gray
if (Test-Path "$sourceRoot\client\src\hooks") {
    Copy-Item "$sourceRoot\client\src\hooks\*" "$destRoot\client\src\hooks\" -Recurse -Force -ErrorAction SilentlyContinue
}

# Styles
Write-Host "  - Styles..." -ForegroundColor Gray
if (Test-Path "$sourceRoot\client\src\styles") {
    Copy-Item "$sourceRoot\client\src\styles\*" "$destRoot\client\src\styles\" -Recurse -Force -ErrorAction SilentlyContinue
}

# Utils
Write-Host "  - Utils..." -ForegroundColor Gray
if (Test-Path "$sourceRoot\client\src\utils") {
    Copy-Item "$sourceRoot\client\src\utils\*" "$destRoot\client\src\utils\" -Recurse -Force -ErrorAction SilentlyContinue
}

# Root files (App.tsx, index.tsx, etc.)
Write-Host "  - Root files..." -ForegroundColor Gray
Copy-Item "$sourceRoot\client\src\App.tsx" "$destRoot\client\src\" -Force -ErrorAction SilentlyContinue
Copy-Item "$sourceRoot\client\src\index.tsx" "$destRoot\client\src\" -Force -ErrorAction SilentlyContinue
Copy-Item "$sourceRoot\client\src\App.css" "$destRoot\client\src\" -Force -ErrorAction SilentlyContinue
Copy-Item "$sourceRoot\client\src\index.css" "$destRoot\client\src\" -Force -ErrorAction SilentlyContinue
Copy-Item "$sourceRoot\client\src\react-app-env.d.ts" "$destRoot\client\src\" -Force -ErrorAction SilentlyContinue

# Public folder
Write-Host "  - Public folder..." -ForegroundColor Gray
if (Test-Path "$sourceRoot\client\public") {
    Copy-Item "$sourceRoot\client\public\*" "$destRoot\client\public\" -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Host "✅ Client files copied`n" -ForegroundColor Green

# Shared Files
Write-Host "Copying Shared Files..." -ForegroundColor Yellow

if (Test-Path "$sourceRoot\shared") {
    Copy-Item "$sourceRoot\shared\*" "$destRoot\shared\" -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Host "✅ Shared files copied`n" -ForegroundColor Green

# Summary
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "✅ File Copy Complete!" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. cd reactPOCE2EHybrid" -ForegroundColor White
Write-Host "2. npm install" -ForegroundColor White
Write-Host "3. cd client && npm install" -ForegroundColor White
Write-Host "4. cd ../server && npm install" -ForegroundColor White
Write-Host "5. cd .. && npm run dev`n" -ForegroundColor White

Write-Host "For detailed instructions, see SETUP_INSTRUCTIONS.md`n" -ForegroundColor Cyan

