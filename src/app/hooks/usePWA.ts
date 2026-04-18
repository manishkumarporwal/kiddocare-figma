import { useEffect } from 'react';

export function usePWA() {
  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => {
            console.log('[Kiddocare PWA] Service worker registered:', reg.scope);
          })
          .catch((err) => {
            console.warn('[Kiddocare PWA] Service worker registration failed:', err);
          });
      });
    }
  }, []);
}
