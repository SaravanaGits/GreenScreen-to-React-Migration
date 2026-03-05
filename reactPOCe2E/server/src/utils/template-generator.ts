/**
 * Template Generator
 * Generates React components, API endpoints, and database repositories from Profound UI JSON
 */

import { ProfoundUIScreen, ProfoundUIField } from './profoundui-parser';

export class TemplateGenerator {
  /**
   * Generate React component template
   */
  static generateReactComponent(screen: ProfoundUIScreen): string {
    const componentName = this.toPascalCase(screen.screenName);
    const fields = screen.fields.map(f => this.generateFieldJSX(f)).join('\n        ');
    const gridCode = screen.grids.length > 0 ? this.generateGridJSX(screen.grids[0]) : '';

    return `/**
 * ${componentName} Component
 * Auto-generated from Profound UI JSON
 */

import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Container
} from '@mui/material';
import { use${componentName} } from '../../hooks/use${componentName}';

const ${componentName}: React.FC = () => {
  const {
    items,
    loading,
    error,
    createItem,
    updateItem,
    deleteItem
  } = use${componentName}();

  const [formData, setFormData] = useState({
${screen.fields.map(f => `    ${f.id}: ''`).join(',\n')}
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createItem(formData);
      // Reset form
      setFormData({
${screen.fields.map(f => `        ${f.id}: ''`).join(',\n')}
      });
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ color: '#FF9800' }}>
          ${screen.screenTitle}
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <Grid container spacing={3}>
${fields}
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Button type="submit" variant="contained" disabled={loading}>
              Submit
            </Button>
            <Button type="button" variant="outlined">
              Clear
            </Button>
          </Box>
        </Box>

${gridCode}
      </Paper>
    </Container>
  );
};

export default ${componentName};
`;
  }

  /**
   * Generate field JSX
   */
  private static generateFieldJSX(field: ProfoundUIField): string {
    const fieldType = this.mapFieldType(field.fieldType);
    
    return `            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="${field.label || field.id}"
                name="${field.id}"
                type="${fieldType}"
                ${field.required ? 'required' : ''}
                ${field.readOnly ? 'disabled' : ''}
                value={formData.${field.id}}
                onChange={(e) => setFormData({ ...formData, ${field.id}: e.target.value })}
              />
            </Grid>`;
  }

  /**
   * Generate grid JSX
   */
  private static generateGridJSX(grid: any): string {
    return `
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Data Grid
          </Typography>
          {/* Grid component will be rendered here */}
        </Box>`;
  }

  /**
   * Generate API controller template
   */
  static generateAPIController(screen: ProfoundUIScreen): string {
    const entityName = this.toPascalCase(screen.screenName);
    const routeName = this.toKebabCase(screen.screenName);

    return `/**
 * ${entityName} Controller
 * Auto-generated from Profound UI JSON
 */

import { Request, Response } from 'express';
import { ${entityName}Service } from '../services/${routeName}.service';

export class ${entityName}Controller {
  private service: ${entityName}Service;

  constructor() {
    this.service = new ${entityName}Service();
  }

  getAll = async (req: Request, res: Response): Promise<void> => {
    try {
      const result = await this.service.getAll();
      res.json({ success: true, data: result });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Internal server error' 
      });
    }
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const result = await this.service.getById(id);
      res.json({ success: true, data: result });
    } catch (error) {
      res.status(404).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Not found' 
      });
    }
  };

  create = async (req: Request, res: Response): Promise<void> => {
    try {
      const result = await this.service.create(req.body);
      res.status(201).json({ success: true, data: result });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Bad request' 
      });
    }
  };

  update = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const result = await this.service.update(id, req.body);
      res.json({ success: true, data: result });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Bad request' 
      });
    }
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      await this.service.delete(id);
      res.json({ success: true, message: 'Deleted successfully' });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Internal server error' 
      });
    }
  };
}
`;
  }

  /**
   * Helper: Convert to PascalCase
   */
  private static toPascalCase(str: string): string {
    return str.replace(/(?:^|[-_])(\w)/g, (_, c) => c ? c.toUpperCase() : '');
  }

  /**
   * Helper: Convert to kebab-case
   */
  private static toKebabCase(str: string): string {
    return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  }

  /**
   * Helper: Map field types
   */
  private static mapFieldType(profoundType: string): string {
    const typeMap: { [key: string]: string } = {
      'textbox': 'text',
      'password': 'password',
      'number': 'number',
      'date': 'date',
      'email': 'email'
    };
    return typeMap[profoundType] || 'text';
  }
}

