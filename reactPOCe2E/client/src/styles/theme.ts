/**
 * Material-UI Theme Configuration
 * Black and Mild Orange Theme
 */

import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FF9800', // Mild Orange
      light: '#FFB74D',
      dark: '#F57C00',
      contrastText: '#000000',
    },
    secondary: {
      main: '#FFA726', // Lighter Orange
      light: '#FFB74D',
      dark: '#FB8C00',
      contrastText: '#000000',
    },
    background: {
      default: '#121212', // Deep Black
      paper: '#1E1E1E', // Slightly lighter black for cards
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B0B0B0',
    },
    error: {
      main: '#F44336',
    },
    warning: {
      main: '#FF9800',
    },
    info: {
      main: '#2196F3',
    },
    success: {
      main: '#4CAF50',
    },
    divider: '#333333',
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
      color: '#FF9800',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      color: '#FF9800',
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 500,
      color: '#FFB74D',
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
        },
        contained: {
          backgroundColor: '#FF9800',
          color: '#000000',
          '&:hover': {
            backgroundColor: '#F57C00',
          },
        },
        outlined: {
          borderColor: '#FF9800',
          color: '#FF9800',
          '&:hover': {
            borderColor: '#FFB74D',
            backgroundColor: 'rgba(255, 152, 0, 0.08)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#1E1E1E',
          backgroundImage: 'none',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: '#2A2A2A',
          '& .MuiTableCell-head': {
            color: '#FF9800',
            fontWeight: 600,
          },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: 'rgba(255, 152, 0, 0.08)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: '#444444',
            },
            '&:hover fieldset': {
              borderColor: '#FF9800',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#FF9800',
            },
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#FF9800',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1E1E1E',
          borderBottom: '2px solid #FF9800',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#1E1E1E',
          border: '1px solid #333333',
        },
      },
    },
  },
});

