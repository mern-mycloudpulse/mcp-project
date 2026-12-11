'use client';

import { useEffect } from 'react';

/**
 * This site does not ship a service worker. Localhost often keeps broken SWs
 * from other projects on the same origin, which surface as FetchEvent /
 * "Failed to convert value to 'Response'" console errors.
 */
export function ClearStaleServiceWorkers() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    void (async () => {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));

      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      }
    })();
  }, []);

  return null;
}
