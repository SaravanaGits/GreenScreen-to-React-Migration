/**
 * Header Component
 * Application header with navigation
 */

import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import { Inventory } from '@mui/icons-material';

const Header: React.FC = () => {
  return (
    <AppBar position="static" elevation={0}>
      <Toolbar>
        <Inventory sx={{ mr: 2, color: '#FF9800', fontSize: 32 }} />
        <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
          Product Management System
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: '#FFB74D' }}>
            POC E2E Application
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

