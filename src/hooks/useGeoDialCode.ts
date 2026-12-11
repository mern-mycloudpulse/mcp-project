'use client';

import { useEffect, useRef } from 'react';
import { findCountryByIso } from '@/data/countryCodes';

const CACHE_KEY = 'mcp_geo_dial_v2';

export type GeoDialCode = {
  code: string;
  iso: string;
};

function readCache(): GeoDialCode | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GeoDialCode & { at?: number };
    if (!parsed?.code || !parsed?.iso) return null;
    // Refresh at most every 10 minutes so VPN changes can apply after a short wait + reload
    if (parsed.at && Date.now() - parsed.at > 10 * 60 * 1000) return null;
    return { code: parsed.code, iso: parsed.iso };
  } catch {
    return null;
  }
}

function writeCache(value: GeoDialCode) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ...value, at: Date.now() }));
  } catch {
    // ignore quota / private mode
  }
}

function clearCache() {
  try {
    sessionStorage.removeItem(CACHE_KEY);
    sessionStorage.removeItem('mcp_geo_dial_v1');
  } catch {
    // ignore
  }
}

async function lookupIsoFromBrowser(): Promise<string | null> {
  // Browser request goes through VPN extensions.
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 3000);

  try {
    const response = await fetch('https://get.geojs.io/v1/ip/country.json', {
      signal: controller.signal,
      cache: 'no-store',
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { country?: string };
    const iso = (data.country || '').trim().toLowerCase();
    return iso.length === 2 ? iso : null;
  } catch {
    try {
      const response = await fetch('https://ipapi.co/json/', {
        signal: controller.signal,
        cache: 'no-store',
      });
      if (!response.ok) return null;
      const data = (await response.json()) as { country_code?: string; error?: boolean };
      if (data.error || !data.country_code) return null;
      const iso = data.country_code.trim().toLowerCase();
      return iso.length === 2 ? iso : null;
    } catch {
      return null;
    }
  } finally {
    window.clearTimeout(timer);
  }
}

async function fetchGeoDialCode(options?: { bypassCache?: boolean }): Promise<GeoDialCode | null> {
  if (!options?.bypassCache) {
    const cached = readCache();
    if (cached) return cached;
  }

  // Browser IP lookup only (no backend /api/geo).
  const iso = await lookupIsoFromBrowser();
  if (!iso) return null;

  const match = findCountryByIso(iso);
  if (!match) return null;

  const value = { code: match.code, iso: match.iso };
  writeCache(value);
  return value;
}

/**
 * Sets dial code from visitor IP/geo once, unless the user already changed it.
 * Uses browser-side IP lookup first so VPN extensions work on localhost.
 */
export function useGeoDialCode(
  apply: (value: GeoDialCode) => void,
  options?: { enabled?: boolean },
) {
  const enabled = options?.enabled !== false;
  const userOverrodeRef = useRef(false);
  const applyRef = useRef(apply);
  applyRef.current = apply;

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const run = () => {
      fetchGeoDialCode()
        .then((value) => {
          if (cancelled || !value || userOverrodeRef.current) return;
          applyRef.current(value);
        })
        .catch(() => {
          // keep default dial code
        });
    };

    // Keep geo/flag CDN off the critical path (LCP / first paint).
    const delayMs = 2500;
    const requestIdle =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback.bind(window)
        : null;
    const cancelIdle =
      typeof window.cancelIdleCallback === 'function'
        ? window.cancelIdleCallback.bind(window)
        : null;

    if (requestIdle) {
      timeoutId = window.setTimeout(() => {
        idleId = requestIdle(run, { timeout: 1500 });
      }, delayMs);
    } else {
      timeoutId = window.setTimeout(run, delayMs);
    }

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      if (idleId !== undefined && cancelIdle) cancelIdle(idleId);
    };
  }, [enabled]);

  return {
    markManualCountry: () => {
      userOverrodeRef.current = true;
    },
    clearManualCountry: () => {
      userOverrodeRef.current = false;
    },
    refreshGeoDialCode: async () => {
      if (userOverrodeRef.current) return null;
      try {
        clearCache();
        const value = await fetchGeoDialCode({ bypassCache: true });
        if (value && !userOverrodeRef.current) applyRef.current(value);
        return value;
      } catch {
        return null;
      }
    },
  };
}
