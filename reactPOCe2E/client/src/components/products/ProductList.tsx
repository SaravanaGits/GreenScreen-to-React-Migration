/**
 * Product List Component
 * Displays products in a table with pagination - Black and Orange Theme
 */

import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Chip,
  Box,
  TablePagination
} from '@mui/material';
import { Edit, Delete, Visibility } from '@mui/icons-material';
import { Product } from '../../shared/types/product.types';
import { formatCurrency, formatDate } from '../../shared/utils/validation.utils';

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
  onView: (product: Product) => void;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  onEdit,
  onDelete,
  onView,
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange
}) => {
  const getStatusColor = (status: string): 'success' | 'error' | 'warning' | 'default' => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Inactive':
        return 'default';
      case 'Discontinued':
        return 'error';
      case 'Out of Stock':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Product Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Quantity</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.PRID} hover>
                <TableCell>{product.PRID}</TableCell>
                <TableCell>
                  <Box sx={{ fontWeight: 500 }}>{product.PRNAME}</Box>
                  <Box sx={{ fontSize: '0.875rem', color: '#B0B0B0', mt: 0.5 }}>
                    {product.PRDESC.substring(0, 50)}...
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip 
                    label={product.PRCAT} 
                    size="small" 
                    sx={{ 
                      backgroundColor: 'rgba(255, 152, 0, 0.1)',
                      color: '#FF9800',
                      border: '1px solid #FF9800'
                    }}
                  />
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, color: '#FF9800' }}>
                  {formatCurrency(product.PRPRICE)}
                </TableCell>
                <TableCell align="right">{product.PRQTY}</TableCell>
                <TableCell>
                  <Chip 
                    label={product.PRSTAT} 
                    color={getStatusColor(product.PRSTAT)}
                    size="small"
                  />
                </TableCell>
                <TableCell sx={{ fontSize: '0.875rem' }}>
                  {formatDate(product.PRCDATE)}
                </TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                    <Tooltip title="View">
                      <IconButton 
                        size="small" 
                        onClick={() => onView(product)}
                        sx={{ color: '#2196F3' }}
                      >
                        <Visibility fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                      <IconButton 
                        size="small" 
                        onClick={() => onEdit(product)}
                        sx={{ color: '#FF9800' }}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton 
                        size="small" 
                        onClick={() => onDelete(product.PRID)}
                        sx={{ color: '#F44336' }}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={total}
        page={page - 1}
        onPageChange={(_, newPage) => onPageChange(newPage + 1)}
        rowsPerPage={pageSize}
        onRowsPerPageChange={(e) => onPageSizeChange(parseInt(e.target.value))}
        rowsPerPageOptions={[5, 10, 25, 50]}
        sx={{
          borderTop: '1px solid #333333',
          '.MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows': {
            color: '#B0B0B0'
          }
        }}
      />
    </Paper>
  );
};

export default ProductList;

