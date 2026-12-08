import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import AppProviders from './context/AppProviders.jsx';

// basename нужен, если сайт открыт не из корня домена (GitHub Pages: /kr5-react-shop/)
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

// Точка входа: createRoot подключает React к <div id="root"> из index.html.
// BrowserRouter включает маршрутизацию, AppProviders — тему MUI (ThemeProvider +
// CssBaseline), корзину, избранное и уведомления.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <AppProviders>
        <App />
      </AppProviders>
    </BrowserRouter>
  </StrictMode>
);
