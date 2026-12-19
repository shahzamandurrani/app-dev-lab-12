import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#1B2A6B' },
    secondary: { main: '#F5A623' },
    background: { default: '#F4F6FB' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { textTransform: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
  },
});

export default theme;

// Shared by the Hero and Contact backgrounds.
export const GRADIENT = 'linear-gradient(135deg, #1B2A6B 0%, #2B3F9E 55%, #9333EA 100%)';
