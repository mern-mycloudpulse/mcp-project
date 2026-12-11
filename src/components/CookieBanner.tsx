'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { isCpadminPath } from '@/lib/isCpadminPath';

const KEY = 'mcp-cookie-consent';
const GA_MEASUREMENT_ID = 'G-SW984TWLVB';

export function CookieBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const choice = window.localStorage.getItem(KEY);
      setAccepted(choice === 'accepted');
      if (choice !== 'accepted' && choice !== 'rejected') setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle('has-cookie', visible);
    return () => document.body.classList.remove('has-cookie');
  }, [visible]);

  useEffect(() => {
    const banner = bannerRef.current;
    if (!visible || !banner) return;

    const body = document.body;
    const updateHeight = () => {
      body.style.setProperty('--cookie-banner-height', `${banner.offsetHeight}px`);
    };
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateHeight);
    observer?.observe(banner);
    if (!observer) window.addEventListener('resize', updateHeight);
    updateHeight();

    return () => {
      observer?.disconnect();
      if (!observer) window.removeEventListener('resize', updateHeight);
      body.style.removeProperty('--cookie-banner-height');
    };
  }, [visible]);

  const choose = (value: 'accepted' | 'rejected') => {
    try {
      window.localStorage.setItem(KEY, value);
    } catch {
      // ignore
    }
    setVisible(false);
    setAccepted(value === 'accepted');
  };

  if (isCpadminPath(pathname)) return null;

  if (accepted) return (
    <>
      <Script id="google-analytics" strategy="afterInteractive">
        {`gtag('consent', 'update', { analytics_storage: 'granted' }); gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="lazyOnload" />
    </>
  );
  if (!visible) return null;

  return (
    <div ref={bannerRef} className="cookie-bar" role="dialog" aria-label="Cookie consent">
      <div className="cookie-bar-inner">
        <p>
          We use optional analytics cookies to understand how visitors use our site. You can accept or reject analytics and continue browsing. See our <Link href="/privacy-policy#cookies">Privacy Policy</Link>.
        </p>
        <div className="cookie-actions">
          <button type="button" className="cookie-reject" onClick={() => choose('rejected')}>
            Reject
          </button>
          <button type="button" className="cookie-accept" onClick={() => choose('accepted')}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
