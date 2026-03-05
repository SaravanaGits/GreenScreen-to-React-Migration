/**
 * Product Form Component
 * Form for creating/editing products - Black and Orange Theme
 */

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  MenuItem,
  Box,
  IconButton
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { Product, ProductFormData } from '../../shared/types/product.types';
import { PRODUCT_CATEGORIES, PRODUCT_STATUS } from '../../shared/constants/product.constants';

interface ProductFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ProductFormData) => Promise<void>;
  product?: Product | null;
  mode: 'create' | 'edit';
}

const ProductForm: React.FC<ProductFormProps> = ({
  open,
  onClose,
  onSubmit,
  product,
  mode
}) => {
  const [formData, setFormData] = useState<ProductFormData>({
    PRNAME: '',
    PRDESC: '',
    PRPRICE: 0,
    PRQTY: 0,
    PRCAT: '',
    PRSTAT: 'Active'
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (product && mode === 'edit') {
      setFormData({
        PRNAME: product.PRNAME,
        PRDESC: product.PRDESC,
        PRPRICE: product.PRPRICE,
        PRQTY: product.PRQTY,
        PRCAT: product.PRCAT,
        PRSTAT: product.PRSTAT
      });
    } else {
      setFormData({
        PRNAME: '',
        PRDESC: '',
        PRPRICE: 0,
        PRQTY: 0,
        PRCAT: '',
        PRSTAT: 'Active'
      });
    }
    setErrors({});
  }, [product, mode, open]);

  const handleChange = (field: keyof ProductFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.PRNAME || formData.PRNAME.trim().length < 3) {
      newErrors.PRNAME = 'Product name must be at least 3 characters';
    }

    if (!formData.PRDESC || formData.PRDESC.trim().length < 10) {
      newErrors.PRDESC = 'Description must be at least 10 characters';
    }

    if (formData.PRPRICE <= 0) {
      newErrors.PRPRICE = 'Price must be greater than 0';
    }

    if (formData.PRQTY < 0) {
      newErrors.PRQTY = 'Quantity cannot be negative';
    }

    if (!formData.PRCAT) {
      newErrors.PRCAT = 'Category is required';
    }

    if (!formData.PRSTAT) {
      newErrors.PRSTAT = 'Status is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: '#1E1E1E',
          border: '2px solid #FF9800'
        }
      }}
    >
      <DialogTitle sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: '1px solid #333333',
        color: '#FF9800'
      }}>
        {mode === 'create' ? 'Create New Product' : 'Edit Product'}
        <IconButton onClick={onClose} size="small" sx={{ color: '#FF9800' }}>
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ mt: 2 }}>
        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Product Name"
                value={formData.PRNAME}
                onChange={(e) => handleChange('PRNAME', e.target.value)}
                error={!!errors.PRNAME}
                helperText={errors.PRNAME}
                required
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                value={formData.PRDESC}
                onChange={(e) => handleChange('PRDESC', e.target.value)}
                error={!!errors.PRDESC}
                helperText={errors.PRDESC}
                multiline
                rows={3}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Price"
                type="number"
                value={formData.PRPRICE}
                onChange={(e) => handleChange('PRPRICE', parseFloat(e.target.value))}
                error={!!errors.PRPRICE}
                helperText={errors.PRPRICE}
                inputProps={{ step: '0.01', min: '0' }}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Quantity"
                type="number"
                value={formData.PRQTY}
                onChange={(e) => handleChange('PRQTY', parseInt(e.target.value))}
                error={!!errors.PRQTY}
                helperText={errors.PRQTY}
                inputProps={{ min: '0' }}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Category"
                value={formData.PRCAT}
                onChange={(e) => handleChange('PRCAT', e.target.value)}
                error={!!errors.PRCAT}
                helperText={errors.PRCAT}
                required
              >
                {Object.values(PRODUCT_CATEGORIES).map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Status"
                value={formData.PRSTAT}
                onChange={(e) => handleChange('PRSTAT', e.target.value)}
                error={!!errors.PRSTAT}
                helperText={errors.PRSTAT}
                required
              >
                {Object.values(PRODUCT_STATUS).map((status) => (
                  <MenuItem key={status} value={status}>
                    {status}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </Box>
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid #333333', p: 2 }}>
        <Button onClick={onClose} variant="outlined" disabled={submitting}>
          Cancel
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained" 
          disabled={submitting}
        >
          {submitting ? 'Saving...' : mode === 'create' ? 'Create' : 'Update'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductForm;

