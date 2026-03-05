/**
 * Setup Verification Script
 * Verifies that all required files and directories are in place
 */

const fs = require('fs');
const path = require('path');

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

const log = {
  success: (msg) => console.log(`${colors.green}✅ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}❌ ${msg}${colors.reset}`),
  warning: (msg) => console.log(`${colors.yellow}⚠️  ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ️  ${msg}${colors.reset}`)
};

const requiredFiles = [
  // Root files
  'package.json',
  'README.md',
  'QUICKSTART.md',
  'PROJECT_SUMMARY.md',
  '.gitignore',
  
  // Client files
  'client/package.json',
  'client/tsconfig.json',
  'client/.env.example',
  'client/public/index.html',
  'client/src/index.tsx',
  'client/src/App.tsx',
  'client/src/styles/theme.ts',
  'client/src/services/api.service.ts',
  'client/src/hooks/useProducts.ts',
  'client/src/components/common/Header.tsx',
  'client/src/components/common/LoadingSpinner.tsx',
  'client/src/components/common/ErrorMessage.tsx',
  'client/src/components/products/ProductsPage.tsx',
  'client/src/components/products/ProductList.tsx',
  'client/src/components/products/ProductForm.tsx',
  
  // Server files
  'server/package.json',
  'server/tsconfig.json',
  'server/.env.example',
  'server/src/server.ts',
  'server/src/config/database.config.ts',
  'server/src/config/profoundjs.config.ts',
  'server/src/config/server.config.ts',
  'server/src/database/connection.ts',
  'server/src/controllers/product.controller.ts',
  'server/src/services/product.service.ts',
  'server/src/repositories/product.repository.ts',
  'server/src/routes/index.ts',
  'server/src/routes/product.routes.ts',
  'server/src/middleware/error.middleware.ts',
  'server/src/middleware/logger.middleware.ts',
  'server/src/utils/profoundjs-adapter.ts',
  'server/src/utils/profoundui-parser.ts',
  'server/src/utils/template-generator.ts',
  
  // Shared files
  'shared/types/product.types.ts',
  'shared/constants/product.constants.ts',
  'shared/utils/validation.utils.ts',
  
  // Scripts
  'scripts/migrate-screen.ts',
  
  // Documentation
  'docs/SETUP.md',
  'docs/MIGRATION_GUIDE.md',
  
  // Sample files
  'profound-ui-screens/product-management.json'
];

const requiredDirectories = [
  'client',
  'client/src',
  'client/src/components',
  'client/src/components/common',
  'client/src/components/products',
  'client/src/hooks',
  'client/src/services',
  'client/src/styles',
  'client/public',
  'server',
  'server/src',
  'server/src/config',
  'server/src/database',
  'server/src/controllers',
  'server/src/services',
  'server/src/repositories',
  'server/src/routes',
  'server/src/middleware',
  'server/src/utils',
  'server/logs',
  'shared',
  'shared/types',
  'shared/constants',
  'shared/utils',
  'scripts',
  'docs',
  'docs/migrations',
  'profound-ui-screens'
];

console.log('\n========================================');
console.log('🔍 reactPOCE2E Setup Verification');
console.log('========================================\n');

let errors = 0;
let warnings = 0;

// Check directories
log.info('Checking directories...');
requiredDirectories.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  if (fs.existsSync(fullPath)) {
    log.success(`Directory: ${dir}`);
  } else {
    log.error(`Missing directory: ${dir}`);
    errors++;
  }
});

console.log('');

// Check files
log.info('Checking files...');
requiredFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (fs.existsSync(fullPath)) {
    log.success(`File: ${file}`);
  } else {
    log.error(`Missing file: ${file}`);
    errors++;
  }
});

console.log('');

// Check environment files
log.info('Checking environment configuration...');
const envFiles = [
  { path: 'server/.env', example: 'server/.env.example' },
  { path: 'client/.env', example: 'client/.env.example' }
];

envFiles.forEach(({ path: envPath, example }) => {
  const fullPath = path.join(__dirname, envPath);
  const examplePath = path.join(__dirname, example);
  
  if (fs.existsSync(fullPath)) {
    log.success(`Environment file exists: ${envPath}`);
  } else if (fs.existsSync(examplePath)) {
    log.warning(`Environment file missing: ${envPath} (copy from ${example})`);
    warnings++;
  } else {
    log.error(`Missing both ${envPath} and ${example}`);
    errors++;
  }
});

console.log('');

// Summary
console.log('========================================');
console.log('📊 Verification Summary');
console.log('========================================\n');

if (errors === 0 && warnings === 0) {
  log.success('All checks passed! ✨');
  console.log('\n🚀 Next steps:');
  console.log('   1. Copy .env.example files to .env');
  console.log('   2. Run: npm run install:all');
  console.log('   3. Run: npm run dev');
  console.log('   4. Access: http://localhost:3000\n');
} else {
  if (errors > 0) {
    log.error(`Found ${errors} error(s)`);
  }
  if (warnings > 0) {
    log.warning(`Found ${warnings} warning(s)`);
  }
  console.log('\n⚠️  Please fix the issues above before proceeding.\n');
  process.exit(1);
}

console.log('========================================\n');

