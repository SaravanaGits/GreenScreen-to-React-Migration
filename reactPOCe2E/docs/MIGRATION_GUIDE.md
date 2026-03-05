# Migration Guide - Profound UI to React

Guide for migrating Profound UI screens to React components using the automated migration tools.

## Overview

This guide explains how to use the migration tools to convert Profound UI JSON screen definitions into React components and API controllers.

## Migration Architecture

```
Profound UI JSON → Parser → Screen Metadata → Template Generator → React Components + API
```

### Components

1. **ProfoundUIParser**: Parses JSON and extracts metadata
2. **TemplateGenerator**: Generates React and API code
3. **ScreenMigrator**: Orchestrates the migration process

## Prerequisites

- Profound UI JSON screen files
- Understanding of screen functionality
- Database schema knowledge

## Migration Process

### Step 1: Prepare Profound UI JSON Files

1. **Export screens from Profound UI**
   - Use Profound UI Designer export feature
   - Save as JSON format

2. **Place files in the correct directory**
   ```bash
   cp your-screen.json profound-ui-screens/
   ```

3. **Verify JSON structure**
   - Check for required fields: `screenName`, `screenTitle`, `items`
   - Ensure field definitions are complete

### Step 2: Run Migration Tool

**Migrate a single screen:**
```bash
npm run migrate profound-ui-screens/your-screen.json
```

**Migrate all screens:**
```bash
npm run migrate:all
```

### Step 3: Review Generated Files

The migration tool generates:

1. **React Component**
   - Location: `client/src/components/{screenName}/`
   - File: `{ScreenName}.tsx`
   - Includes: Form, list, and CRUD operations

2. **API Controller**
   - Location: `server/src/controllers/`
   - File: `{screen-name}.controller.ts`
   - Includes: HTTP request handlers

3. **Migration Summary**
   - Location: `docs/migrations/`
   - File: `{screenName}-migration.md`
   - Includes: Summary and next steps

### Step 4: Customize Generated Code

1. **Review React Component**
   - Adjust styling and layout
   - Add custom validation
   - Implement business logic

2. **Review API Controller**
   - Add authentication/authorization
   - Implement error handling
   - Add logging

3. **Create Service Layer**
   - Implement business logic
   - Add data validation
   - Handle transactions

4. **Create Repository**
   - Implement database operations
   - Add query optimization
   - Handle database-specific logic

### Step 5: Test the Migration

1. **Unit Tests**
   ```bash
   # Test React component
   cd client && npm test

   # Test API controller
   cd server && npm test
   ```

2. **Integration Tests**
   - Test API endpoints
   - Test database operations
   - Test error scenarios

3. **Manual Testing**
   - Test CRUD operations
   - Test validation
   - Test edge cases

## Example Migration

### Input: Profound UI JSON

```json
{
  "screenName": "CustomerMaintenance",
  "screenTitle": "Customer Maintenance",
  "items": [
    {
      "field": {
        "id": "CUSTID",
        "name": "CUSTID",
        "label": "Customer ID",
        "dataType": "integer",
        "required": true
      }
    },
    {
      "field": {
        "id": "CUSTNAME",
        "name": "CUSTNAME",
        "label": "Customer Name",
        "dataType": "varchar",
        "length": 100,
        "required": true
      }
    }
  ]
}
```

### Output: React Component

```typescript
// client/src/components/customermaintenance/CustomerMaintenance.tsx
import React, { useState } from 'react';
import { TextField, Button } from '@mui/material';

const CustomerMaintenance: React.FC = () => {
  const [formData, setFormData] = useState({
    CUSTID: 0,
    CUSTNAME: ''
  });

  // ... component logic
};
```

### Output: API Controller

```typescript
// server/src/controllers/customer-maintenance.controller.ts
export class CustomerMaintenanceController {
  async getAll(req: Request, res: Response) {
    // ... implementation
  }
  
  async create(req: Request, res: Response) {
    // ... implementation
  }
}
```

## Migration Patterns

### Field Type Mapping

| Profound UI Type | React Component | Validation |
|-----------------|-----------------|------------|
| textbox | TextField | maxLength |
| number | TextField (type="number") | min, max |
| date | DatePicker | date format |
| dropdown | Select | enum values |
| checkbox | Checkbox | boolean |

### Grid Migration

Profound UI grids are converted to:
- Material-UI Table
- Pagination support
- Sorting and filtering
- Row actions (edit, delete)

### Button Actions

| Profound UI Action | React Handler |
|-------------------|---------------|
| submit | handleSubmit() |
| clear | handleClear() |
| delete | handleDelete() |
| custom | handleCustomAction() |

## Best Practices

### 1. Incremental Migration

- Start with simple screens
- Test thoroughly before moving to complex screens
- Build reusable components

### 2. Code Review

- Review generated code
- Ensure consistency with existing code
- Follow project coding standards

### 3. Documentation

- Document custom changes
- Update migration summary
- Add inline comments

### 4. Testing

- Write unit tests for components
- Write integration tests for APIs
- Perform manual testing

### 5. Database Considerations

- Verify table names and columns
- Check data types compatibility
- Handle DB2 to SQLite differences

## Troubleshooting

### Parser Errors

**Issue**: JSON parsing fails
- **Solution**: Validate JSON structure
- **Tool**: Use JSON validator

### Missing Fields

**Issue**: Generated component missing fields
- **Solution**: Check JSON field definitions
- **Verify**: All required fields are present

### Type Mismatches

**Issue**: TypeScript errors in generated code
- **Solution**: Review type definitions
- **Fix**: Update shared types

### Database Errors

**Issue**: SQL queries fail
- **Solution**: Check table/column names
- **Verify**: Database schema matches JSON

## Advanced Topics

### Custom Templates

Modify template generator for custom output:

```typescript
// server/src/utils/template-generator.ts
export class TemplateGenerator {
  static generateReactComponent(screen: ParsedScreen): string {
    // Customize template here
  }
}
```

### Batch Migration

Migrate multiple screens:

```bash
# Create batch script
for file in profound-ui-screens/*.json; do
  npm run migrate "$file"
done
```

### Migration Hooks

Add pre/post migration hooks:

```typescript
// scripts/migrate-screen.ts
class ScreenMigrator {
  async beforeMigration(screen: ParsedScreen) {
    // Custom logic before migration
  }
  
  async afterMigration(screen: ParsedScreen) {
    // Custom logic after migration
  }
}
```

## Next Steps

1. Review [Setup Guide](./SETUP.md)
2. Study [Production Migration Strategy](../../reactPocApp/PRODUCTION_MIGRATION_STRATEGY.html)
3. Start with a pilot screen migration
4. Iterate and refine the process

## Support

For migration assistance:
- Review migration summaries in `docs/migrations/`
- Check server logs for errors
- Consult the development team

