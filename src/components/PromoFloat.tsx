'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useContactModal } from '@/components/ContactModalProvider';
import { isCpadminPath } from '@/lib/isCpadminPath';

const SESSION_KEY = 'mcp-promo-float-dismissed';
const SCROLL_THRESHOLD = 0.2;

function isPromoBlockedPath(pathname: string | null | undefined) {
  if (!pathname) return false;
  if (isCpadminPath(pathname)) return true;
  const path = pathname.split('?')[0]?.split('#')[0] || pathname;
  return (
    path === '/contact' ||
    path === '/thank-you' ||
    path.startsWith('/contact/') ||
    path.startsWith('/thank-you/')
  );
}

export function PromoFloat() {
  const pathname = usePathname();
  const { open, openPopupModal } = useContactModal();
  const [visible, setVisible] = useState(false);
  const [locationPath, setLocationPath] = useState(pathname);
  const hideOnPage =
    isPromoBlockedPath(pathname) || isPromoBlockedPath(locationPath);

  useEffect(() => {
    const syncPath = () => setLocationPath(window.location.pathname);
    syncPath();
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, [pathname]);

  useEffect(() => {
    setVisible(false);
    if (hideOnPage) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') return;
    } catch {
      // ignore storage errors
    }

    function stopListening() {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    }

    function checkScroll() {
      if (isPromoBlockedPath(window.location.pathname)) return;
      const scroller = document.scrollingElement ?? document.documentElement;
      const scrollTop = Math.max(window.scrollY || 0, scroller.scrollTop || 0);
      const scrollableHeight = Math.max(
        1,
        (scroller.scrollHeight || document.documentElement.scrollHeight) - (window.innerHeight || scroller.clientHeight),
      );
      if (scrollTop / scrollableHeight < SCROLL_THRESHOLD) return;
      stopListening();
      setVisible(true);
    }

    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    const initialCheck = window.requestAnimationFrame(checkScroll);
    return () => {
      window.cancelAnimationFrame(initialCheck);
      stopListening();
    };
  }, [hideOnPage, pathname]);

  useEffect(() => {
    document.body.classList.toggle('has-promo-float', visible && !open && !hideOnPage);
    return () => document.body.classList.remove('has-promo-float');
  }, [visible, open, hideOnPage]);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (hideOnPage || !visible || open) return null;

  return (
    <div className="promo-float" role="complementary" aria-label="Christmas offer">
      <button type="button" className="promo-float-close" aria-label="Dismiss offer" onClick={dismiss}>
        ×
      </button>
      <button
        type="button"
        className="promo-float-trigger"
        onClick={openPopupModal}
        aria-label="Get a Christmas offer quote for 30% off your first project invoice"
      >
        <Image
          src="/images/promo/floating-offer-banner.webp"
          alt=""
          width={288}
          height={360}
          unoptimized
          loading="eager"
          fetchPriority="low"
        />
      </button>
    </div>
  );
}
