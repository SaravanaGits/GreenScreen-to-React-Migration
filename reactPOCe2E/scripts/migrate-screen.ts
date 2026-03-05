/**
 * Screen Migration Tool
 * Automates the migration of Profound UI screens to React
 * 
 * Usage: ts-node scripts/migrate-screen.ts <profound-ui-json-file>
 */

import fs from 'fs';
import path from 'path';
import { ProfoundUIParser } from '../server/src/utils/profoundui-parser';
import { TemplateGenerator } from '../server/src/utils/template-generator';

class ScreenMigrator {
  private profoundUIDir: string;
  private outputDir: string;

  constructor() {
    this.profoundUIDir = path.join(__dirname, '../profound-ui-screens');
    this.outputDir = path.join(__dirname, '../');
  }

  /**
   * Migrate a single screen from Profound UI JSON
   */
  async migrateScreen(jsonFilePath: string): Promise<void> {
    console.log('\n========================================');
    console.log('🚀 Screen Migration Tool');
    console.log('========================================\n');

    try {
      // Read Profound UI JSON file
      console.log(`📄 Reading Profound UI JSON: ${jsonFilePath}`);
      const jsonContent = fs.readFileSync(jsonFilePath, 'utf-8');
      const jsonData = JSON.parse(jsonContent);

      // Parse the JSON
      console.log('🔍 Parsing Profound UI JSON...');
      const screen = ProfoundUIParser.parseJSON(jsonData);
      console.log(`✅ Parsed screen: ${screen.screenTitle}`);

      // Generate React component
      console.log('⚛️  Generating React component...');
      const componentCode = TemplateGenerator.generateReactComponent(screen);
      const componentPath = path.join(
        this.outputDir,
        'client/src/components',
        screen.screenName.toLowerCase(),
        `${this.toPascalCase(screen.screenName)}.tsx`
      );
      this.writeFile(componentPath, componentCode);
      console.log(`✅ Created: ${componentPath}`);

      // Generate API controller
      console.log('🔌 Generating API controller...');
      const controllerCode = TemplateGenerator.generateAPIController(screen);
      const controllerPath = path.join(
        this.outputDir,
        'server/src/controllers',
        `${this.toKebabCase(screen.screenName)}.controller.ts`
      );
      this.writeFile(controllerPath, controllerCode);
      console.log(`✅ Created: ${controllerPath}`);

      // Extract database schema
      console.log('🗄️  Extracting database schema...');
      const schema = ProfoundUIParser.extractDatabaseSchema(screen);
      console.log(`✅ Table: ${schema.tableName}`);
      console.log(`   Columns: ${schema.columns.length}`);

      // Generate migration summary
      this.generateMigrationSummary(screen, componentPath, controllerPath);

      console.log('\n========================================');
      console.log('✅ Migration completed successfully!');
      console.log('========================================\n');

    } catch (error) {
      console.error('\n❌ Migration failed:', error);
      throw error;
    }
  }

  /**
   * Migrate all screens in the profound-ui-screens directory
   */
  async migrateAllScreens(): Promise<void> {
    console.log('🔄 Migrating all screens...\n');

    if (!fs.existsSync(this.profoundUIDir)) {
      console.log(`⚠️  Directory not found: ${this.profoundUIDir}`);
      console.log('Creating directory for Profound UI JSON files...');
      fs.mkdirSync(this.profoundUIDir, { recursive: true });
      console.log('✅ Please place your Profound UI JSON files in this directory.');
      return;
    }

    const files = fs.readdirSync(this.profoundUIDir)
      .filter(file => file.endsWith('.json'));

    if (files.length === 0) {
      console.log('⚠️  No JSON files found in profound-ui-screens directory');
      return;
    }

    console.log(`Found ${files.length} JSON file(s)\n`);

    for (const file of files) {
      const filePath = path.join(this.profoundUIDir, file);
      await this.migrateScreen(filePath);
    }
  }

  /**
   * Write file with directory creation
   */
  private writeFile(filePath: string, content: string): void {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, content, 'utf-8');
  }

  /**
   * Generate migration summary
   */
  private generateMigrationSummary(
    screen: any,
    componentPath: string,
    controllerPath: string
  ): void {
    const summary = `
# Migration Summary: ${screen.screenTitle}

## Generated Files
- React Component: ${componentPath}
- API Controller: ${controllerPath}

## Screen Details
- Screen Name: ${screen.screenName}
- Fields: ${screen.fields.length}
- Grids: ${screen.grids.length}
- Buttons: ${screen.buttons.length}

## Next Steps
1. Review and customize the generated React component
2. Implement the service layer for the API controller
3. Create the repository for database operations
4. Add routing for the new component
5. Test the migrated screen

Generated on: ${new Date().toISOString()}
`;

    const summaryPath = path.join(
      this.outputDir,
      'docs/migrations',
      `${screen.screenName}-migration.md`
    );
    this.writeFile(summaryPath, summary);
    console.log(`📝 Migration summary: ${summaryPath}`);
  }

  private toPascalCase(str: string): string {
    return str.replace(/(?:^|[-_])(\w)/g, (_, c) => c ? c.toUpperCase() : '');
  }

  private toKebabCase(str: string): string {
    return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  }
}

// CLI execution
const main = async () => {
  const migrator = new ScreenMigrator();
  const args = process.argv.slice(2);

  if (args.length === 0) {
    // Migrate all screens
    await migrator.migrateAllScreens();
  } else {
    // Migrate specific screen
    const jsonFile = args[0];
    await migrator.migrateScreen(jsonFile);
  }
};

if (require.main === module) {
  main().catch(console.error);
}

export default ScreenMigrator;

