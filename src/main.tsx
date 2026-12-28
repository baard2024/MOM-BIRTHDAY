import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Register lightweight service worker silently for offline readiness after initial load
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Silently ignore registration issues inside restricted preview frames
    });
  });
}

createRoot(document.getElementById('root')!).render(<App />);
