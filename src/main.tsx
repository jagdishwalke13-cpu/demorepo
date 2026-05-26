// Safeguard against sandbox override of fetch in iframe environments
try {
  const originalFetch = window.fetch;
  let customFetch = originalFetch;
  Object.defineProperty(window, 'fetch', {
    configurable: true,
    enumerable: true,
    get() { return customFetch; },
    set(val) { customFetch = val; }
  });
} catch (e) {
  console.warn('Unable to patch window.fetch setter in bundle:', e);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
