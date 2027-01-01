import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RealityThemeProvider } from './components/theme-toggle';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RealityThemeProvider>
      <App />
    </RealityThemeProvider>
  </StrictMode>
);
