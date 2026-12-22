import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SiteConfigProvider } from './context/SiteConfigContext';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteConfigProvider>
      <App />
    </SiteConfigProvider>
  </StrictMode>
);
