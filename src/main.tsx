import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App';

const theme = createTheme({
  palette: { primary: { main: '#174d38' }, secondary: { main: '#d49a35' }, background: { default: '#f7f8f5' } },
  typography: { fontFamily: '"Roboto", "Noto Sans Telugu", sans-serif', button: { textTransform: 'none', fontWeight: 600 } },
  shape: { borderRadius: 14 }
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><ThemeProvider theme={theme}><CssBaseline /><App /></ThemeProvider></React.StrictMode>
);
