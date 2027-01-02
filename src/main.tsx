import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/league-gothic';
import '@fontsource-variable/schibsted-grotesk';
import './index.css';
import App from './App';

const root = createRoot(document.getElementById('root')!);

// Render at once, so the browser finds the section when a link like /#leadership is opened.
flushSync(() =>
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  )
);
