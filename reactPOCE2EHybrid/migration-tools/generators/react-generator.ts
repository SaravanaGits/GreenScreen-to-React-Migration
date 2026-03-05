/**
 * React Component Generator
 * Generates React components from Profound UI screen metadata
 */

import { ProfoundUIScreen, ProfoundUIField, ProfoundUIGrid } from '../parsers/profound-parser';

export class ReactComponentGenerator {
  /**
   * Generate main React component
   */
  static generateComponent(screen: ProfoundUIScreen): string {
    const componentName = this.toPascalCase(screen.screenName);
    const hasGrid = screen.grids.length > 0;

    return `/**
 * ${componentName} Component
 * Auto-generated from Profound UI JSON
 * Generated: ${new Date().toISOString()}
 */

import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  CircularProgress,
  Alert
} from '@mui/material';
${hasGrid ? "import { DataGrid, GridColDef } from '@mui/x-data-grid';" : ''}
import { apiService } from '../../services/api.service';
import { ${componentName}Data } from '../../../shared/types/${screen.screenName.toLowerCase()}.types';

const ${componentName}: React.FC = () => {
  // State management
  const [formData, setFormData] = useState<Partial<${componentName}Data>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
${hasGrid ? `  const [gridData, setGridData] = useState<any[]>([]);` : ''}

  // Handle form field changes
  const handleChange = (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  // Handle form submission
  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await apiService.post('/${screen.screenName.toLowerCase()}', formData);
      setSuccess('Operation completed successfully');
${hasGrid ? `      if (response.data) {
        setGridData(response.data);
      }` : ''}
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper elevation={3} sx={{ p: 3, backgroundColor: '#1a1a1a' }}>
        <Typography variant="h4" gutterBottom sx={{ color: '#FF9800', mb: 3 }}>
          ${screen.screenTitle}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Grid container spacing={2}>
${this.generateFormFields(screen.fields)}
        </Grid>

        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
${this.generateButtons(screen.buttons)}
        </Box>

${hasGrid ? this.generateGridSection(screen.grids[0]) : ''}
      </Paper>
    </Box>
  );
};

export default ${componentName};
`;
  }

  /**
   * Generate form fields
   */
  private static generateFormFields(fields: ProfoundUIField[]): string {
    return fields.map(field => {
      const fieldId = this.toCamelCase(field.id);
      return `          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="${field.label || field.id}"
              name="${fieldId}"
              value={formData.${fieldId} || ''}
              onChange={handleChange('${fieldId}')}
              ${field.required ? 'required' : ''}
              sx={{
                '& .MuiInputLabel-root': { color: '#FF9800' },
                '& .MuiOutlinedInput-root': {
                  color: '#fff',
                  '& fieldset': { borderColor: '#FF9800' },
                  '&:hover fieldset': { borderColor: '#FFB74D' },
                  '&.Mui-focused fieldset': { borderColor: '#FF9800' }
                }
              }}
            />
          </Grid>`;
    }).join('\n');
  }

  /**
   * Generate buttons
   */
  private static generateButtons(buttons: ProfoundUIField[]): string {
    if (buttons.length === 0) {
      return `          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={loading}
            sx={{
              backgroundColor: '#FF9800',
              '&:hover': { backgroundColor: '#FFB74D' }
            }}
          >
            {loading ? <CircularProgress size={24} /> : 'Submit'}
          </Button>`;
    }

    return buttons.map(button => `          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={loading}
            sx={{
              backgroundColor: '#FF9800',
              '&:hover': { backgroundColor: '#FFB74D' }
            }}
          >
            {loading ? <CircularProgress size={24} /> : '${button.value || button.id}'}
          </Button>`).join('\n');
  }

  /**
   * Generate grid section
   */
  private static generateGridSection(grid: ProfoundUIGrid): string {
    return `
        <Box sx={{ mt: 4, height: 400 }}>
          <DataGrid
            rows={gridData}
            columns={${this.generateGridColumns(grid)}}
            pageSize={${grid.numberOfRows || 10}}
            rowsPerPageOptions={[10, 25, 50]}
            checkboxSelection
            disableSelectionOnClick
            sx={{
              color: '#fff',
              '& .MuiDataGrid-cell': { borderColor: '#333' },
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#FF9800',
                color: '#000'
              }
            }}
          />
        </Box>`;
  }

  /**
   * Generate grid columns
   */
  private static generateGridColumns(grid: ProfoundUIGrid): string {
    const columns = grid.columns || [];
    const colDefs = columns.map(col => `    { field: '${col.dataField}', headerName: '${col.header}', width: ${col.width || 150} }`);
    return `[\n${colDefs.join(',\n')}\n  ]`;
  }

  /**
   * Convert string to PascalCase
   */
  private static toPascalCase(str: string): string {
    return str.replace(/(?:^|[-_])(\w)/g, (_, c) => c ? c.toUpperCase() : '');
  }

  /**
   * Convert string to camelCase
   */
  private static toCamelCase(str: string): string {
    const pascal = this.toPascalCase(str);
    return pascal.charAt(0).toLowerCase() + pascal.slice(1);
  }
}

