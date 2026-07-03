import { createContext, useState, useContext, useMemo } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  const theme = useMemo(() => {
    return createTheme({
      palette: {
        mode: isDark ? 'dark' : 'light',
        primary: {
          main: isDark ? '#00d4ff' : '#0066cc',
          light: '#4db8ff',
          dark: '#0052a3',
        },
        secondary: {
          main: isDark ? '#ff006e' : '#ff0099',
          light: '#ff4db8',
          dark: '#cc0078',
        },
        background: {
          default: isDark ? '#0a0e27' : '#f5f7fa',
          paper: isDark ? '#1a1f3a' : '#ffffff',
        },
        text: {
          primary: isDark ? '#e0e0e0' : '#1a1a1a',
          secondary: isDark ? '#b0b0b0' : '#666666',
        },
      },
      typography: {
        fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
          fontWeight: 700,
          fontSize: '3.5rem',
          background: 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        },
        h2: {
          fontWeight: 700,
          fontSize: '2.5rem',
          background: 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        },
      },
      components: {
        MuiButton: {
          styleOverrides: {
            root: {
              textTransform: 'none',
              borderRadius: '8px',
              fontWeight: 600,
              transition: 'all 0.3s ease',
            },
            contained: {
              background: 'linear-gradient(135deg, #00d4ff 0%, #0066cc 100%)',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 10px 25px rgba(0, 212, 255, 0.4)',
              },
            },
          },
        },
      },
    });
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
