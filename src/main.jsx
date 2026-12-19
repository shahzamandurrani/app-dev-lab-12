import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './theme.js';
import { makeStore } from './store/store.js';
import App from './App.jsx';

// Given: do not edit. The router and the store live here, outside App, so a
// test can wrap App in a MemoryRouter and a fresh store of its own.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={makeStore()}>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
