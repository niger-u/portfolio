import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/league-gothic';
import '@fontsource-variable/schibsted-grotesk';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
