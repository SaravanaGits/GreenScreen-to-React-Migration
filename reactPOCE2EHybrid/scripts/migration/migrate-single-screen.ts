/**
 * Single Screen Migration Script
 * Migrates a single Profound UI screen to React
 * 
 * Usage: npm run migrate:single -- --file profound-ui-screens/custinq.json
 */

import fs from 'fs';
import path from 'path';
import { ProfoundUIParser } from '../../migration-tools/parsers/profound-parser';
import { ReactComponentGenerator } from '../../migration-tools/generators/react-generator';

interface MigrationOptions {
  file: string;
}

class ScreenMigrator {
  private rootDir: string;
  private profoundUIDir: string;
  private clientDir: string;
  private serverDir: string;
  private sharedDir: string;
  private logsDir: string;

  constructor() {
    this.rootDir = path.join(__dirname, '../..');
    this.profoundUIDir = path.join(this.rootDir, 'profound-ui-screens');
    this.clientDir = path.join(this.rootDir, 'client/src');
    this.serverDir = path.join(this.rootDir, 'server/src');
    this.sharedDir = path.join(this.rootDir, 'shared');
    this.logsDir = path.join(this.rootDir, 'migration-logs');
  }

  /**
   * Migrate a single screen
   */
  async migrateScreen(jsonFilePath: string): Promise<void> {
    const startTime = Date.now();
    const logMessages: string[] = [];

    try {
      console.log('\n========================================');
      console.log('🚀 Starting Screen Migration');
      console.log('========================================\n');

      // Read Profound UI JSON file
      console.log(`📄 Reading Profound UI JSON: ${jsonFilePath}`);
      logMessages.push(`Reading JSON file: ${jsonFilePath}`);
      
      const jsonContent = fs.readFileSync(jsonFilePath, 'utf-8');
      const jsonData = JSON.parse(jsonContent);

      // Parse the JSON
      console.log('🔍 Parsing Profound UI JSON...');
      const screen = ProfoundUIParser.parseJSON(jsonData);
      console.log(`✅ Parsed screen: ${screen.screenTitle} (${screen.screenName})`);
      logMessages.push(`Parsed screen: ${screen.screenName}`);
      logMessages.push(`  - Fields: ${screen.fields.length}`);
      logMessages.push(`  - Grids: ${screen.grids.length}`);
      logMessages.push(`  - Buttons: ${screen.buttons.length}`);

      // Generate React component
      console.log('⚛️  Generating React component...');
      const componentCode = ReactComponentGenerator.generateComponent(screen);
      
      // Create component directory
      const componentName = this.toPascalCase(screen.screenName);
      const componentDir = path.join(this.clientDir, 'components/migrated', componentName);
      this.ensureDirectoryExists(componentDir);

      // Write component file
      const componentPath = path.join(componentDir, `${componentName}.tsx`);
      fs.writeFileSync(componentPath, componentCode);
      console.log(`✅ Created: ${componentPath}`);
      logMessages.push(`Created component: ${componentPath}`);

      // Generate TypeScript types
      console.log('📝 Generating TypeScript types...');
      const typesCode = this.generateTypes(screen);
      const typesPath = path.join(this.sharedDir, 'types', `${screen.screenName.toLowerCase()}.types.ts`);
      this.ensureDirectoryExists(path.dirname(typesPath));
      fs.writeFileSync(typesPath, typesCode);
      console.log(`✅ Created: ${typesPath}`);
      logMessages.push(`Created types: ${typesPath}`);

      // Generate API controller
      console.log('🔌 Generating API controller...');
      const controllerCode = this.generateController(screen);
      const controllerPath = path.join(this.serverDir, 'controllers', `${screen.screenName.toLowerCase()}.controller.ts`);
      this.ensureDirectoryExists(path.dirname(controllerPath));
      fs.writeFileSync(controllerPath, controllerCode);
      console.log(`✅ Created: ${controllerPath}`);
      logMessages.push(`Created controller: ${controllerPath}`);

      // Generate API routes
      console.log('🛣️  Generating API routes...');
      const routesCode = this.generateRoutes(screen);
      const routesPath = path.join(this.serverDir, 'routes', `${screen.screenName.toLowerCase()}.routes.ts`);
      this.ensureDirectoryExists(path.dirname(routesPath));
      fs.writeFileSync(routesPath, routesCode);
      console.log(`✅ Created: ${routesPath}`);
      logMessages.push(`Created routes: ${routesPath}`);

      // Write migration log
      const duration = Date.now() - startTime;
      logMessages.push(`\nMigration completed in ${duration}ms`);
      this.writeMigrationLog(screen.screenName, logMessages);

      console.log('\n========================================');
      console.log('✅ Migration Completed Successfully!');
      console.log('========================================');
      console.log(`⏱️  Duration: ${duration}ms`);
      console.log(`📁 Component: ${componentPath}`);
      console.log(`📁 Types: ${typesPath}`);
      console.log(`📁 Controller: ${controllerPath}`);
      console.log(`📁 Routes: ${routesPath}`);
      console.log('\n📝 Next Steps:');
      console.log('  1. Review generated files');
      console.log('  2. Add business logic to controller');
      console.log('  3. Test in browser: http://localhost:3000');
      console.log('  4. Run validation: npm run migrate:validate -- --screen ' + screen.screenName.toLowerCase());
      console.log('========================================\n');

    } catch (error) {
      console.error('\n❌ Migration failed:', error);
      logMessages.push(`ERROR: ${error instanceof Error ? error.message : error}`);
      this.writeMigrationLog('FAILED', logMessages);
      throw error;
    }
  }

  /**
   * Generate TypeScript types
   */
  private generateTypes(screen: any): string {
    const componentName = this.toPascalCase(screen.screenName);
    const fields = screen.fields.map((f: any) => {
      const fieldName = this.toCamelCase(f.id);
      const fieldType = this.mapDataType(f.dataType);
      return `  ${fieldName}${f.required ? '' : '?'}: ${fieldType};`;
    }).join('\n');

    return `/**
 * ${componentName} Types
 * Auto-generated from Profound UI JSON
 */

export interface ${componentName}Data {
${fields}
}

export interface ${componentName}Response {
  success: boolean;
  data?: ${componentName}Data;
  error?: string;
}
`;
  }

  /**
   * Generate API controller
   */
  private generateController(screen: any): string {
    const componentName = this.toPascalCase(screen.screenName);
    const screenName = screen.screenName.toLowerCase();

    return `/**
 * ${componentName} Controller
 * Auto-generated from Profound UI JSON
 */

import { Request, Response } from 'express';

export class ${componentName}Controller {
  /**
   * Handle ${componentName} request
   */
  async handle${componentName}(req: Request, res: Response): Promise<void> {
    try {
      const data = req.body;

      // TODO: Add business logic here
      // TODO: Call IBM i program if needed
      // TODO: Query database

      res.json({
        success: true,
        data: data,
        message: '${componentName} processed successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}
`;
  }

  /**
   * Generate API routes
   */
  private generateRoutes(screen: any): string {
    const componentName = this.toPascalCase(screen.screenName);

    return `/**
 * ${componentName} Routes
 * Auto-generated from Profound UI JSON
 */

import { Router } from 'express';
import { ${componentName}Controller } from '../controllers/${screen.screenName.toLowerCase()}.controller';

export const create${componentName}Routes = (controller: ${componentName}Controller): Router => {
  const router = Router();

  router.post('/', (req, res) => controller.handle${componentName}(req, res));
  router.get('/', (req, res) => controller.handle${componentName}(req, res));

  return router;
};
`;
  }

  /**
   * Ensure directory exists
   */
  private ensureDirectoryExists(dirPath: string): void {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  }

  /**
   * Write migration log
   */
  private writeMigrationLog(screenName: string, messages: string[]): void {
    this.ensureDirectoryExists(this.logsDir);
    const timestamp = new Date().toISOString().replace(/:/g, '-');
    const logPath = path.join(this.logsDir, `${screenName}-${timestamp}.log`);
    const logContent = messages.join('\n');
    fs.writeFileSync(logPath, logContent);
  }

  /**
   * Map Profound UI data type to TypeScript type
   */
  private mapDataType(dataType: string): string {
    const typeMap: { [key: string]: string } = {
      'char': 'string',
      'varchar': 'string',
      'packed': 'number',
      'zoned': 'number',
      'integer': 'number',
      'date': 'string',
      'time': 'string',
      'timestamp': 'string'
    };
    return typeMap[dataType?.toLowerCase()] || 'string';
  }

  /**
   * Convert string to PascalCase
   */
  private toPascalCase(str: string): string {
    return str.replace(/(?:^|[-_])(\w)/g, (_, c) => c ? c.toUpperCase() : '');
  }

  /**
   * Convert string to camelCase
   */
  private toCamelCase(str: string): string {
    const pascal = this.toPascalCase(str);
    return pascal.charAt(0).toLowerCase() + pascal.slice(1);
  }
}

/**
 * Main execution
 */
const main = async () => {
  const args = process.argv.slice(2);
  const fileArg = args.find(arg => arg.startsWith('--file='));

  if (!fileArg) {
    console.error('❌ Error: --file argument is required');
    console.log('\nUsage: npm run migrate:single -- --file profound-ui-screens/custinq.json');
    process.exit(1);
  }

  const filePath = fileArg.split('=')[1];
  const migrator = new ScreenMigrator();

  try {
    await migrator.migrateScreen(filePath);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
};

main();


