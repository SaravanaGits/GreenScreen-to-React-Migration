/**
 * Main App Component
 * Root component with theme provider and routing
 */

import React from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { theme } from './styles/theme';
import Header from './components/common/Header';
import ProductsPage from './components/products/ProductsPage';

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ 
        minHeight: '100vh', 
        backgroundColor: '#121212',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <Header />
        <Box sx={{ flex: 1 }}>
          <ProductsPage />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;

