/**
 * Loading Spinner Component
 */

import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

interface LoadingSpinnerProps {
  message?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message = 'Loading...' }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        gap: 2
      }}
    >
      <CircularProgress sx={{ color: '#FF9800' }} size={60} />
      <Typography variant="body1" sx={{ color: '#FFB74D' }}>
        {message}
      </Typography>
    </Box>
  );
};

export default LoadingSpinner;

