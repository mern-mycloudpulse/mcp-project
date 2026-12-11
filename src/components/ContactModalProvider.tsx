'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ContactModal } from '@/components/ContactModal';
import { isCpadminPath } from '@/lib/isCpadminPath';

type ContactModalContextValue = {
  open: boolean;
  /** Always goes to /contact page (never opens the popup). */
  openModal: () => void;
  /** Opens the shared Lets Talk Growth popup from a page or site component. */
  openPopupModal: () => void;
  closeModal: () => void;
};

const ContactModalContext = createContext<ContactModalContextValue | null>(null);
const FIRST_AUTO_OPEN_MS = 90_000;
const AUTO_OPEN_INCREMENT_MS = 60_000;
const POPUP_EXCLUDED_PATHS = new Set([
  '/career',
  '/contact',
  '/client-testimonials',
  '/partners',
  '/faq',
  '/refund-policy',
  '/privacy-policy',
  '/terms-and-conditions',
  '/thank-you',
]);

function isInViewport(element: Element | null) {
  if (!element) return false;
  const bounds = element.getBoundingClientRect();
  return bounds.height > 0 && bounds.bottom > 0 && bounds.top < window.innerHeight;
}

function isAutoPopupBlocked() {
  const heading = document.querySelector('main h1');
  const hero = heading?.closest('section, header') ?? heading;
  return document.hidden || isInViewport(hero) || isInViewport(document.querySelector('.foot-contact'));
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const canShowPopup = !isCpadminPath(pathname) && !POPUP_EXCLUDED_PATHS.has(pathname);
  const [open, setOpen] = useState(false);
  const automaticOpenCount = useRef(0);

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  // Header / footer / CTA "Contact Us" flows: always the contact page.
  const openModal = useCallback(() => {
    setOpen(false);
    if (pathname !== '/contact') {
      router.push('/contact');
    }
  }, [pathname, router]);

  const openPopupModal = useCallback(() => {
    if (!canShowPopup) {
      router.push('/contact');
      return;
    }
    setOpen(true);
  }, [canShowPopup, router]);

  useEffect(() => {
    automaticOpenCount.current = 0;
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open || !canShowPopup) return;

    const delay = FIRST_AUTO_OPEN_MS + automaticOpenCount.current * AUTO_OPEN_INCREMENT_MS;
    let fired = false;
    const deadline = Date.now() + delay;
    const openWhenDue = () => {
      if (fired || Date.now() < deadline || isAutoPopupBlocked()) return;
      fired = true;
      automaticOpenCount.current += 1;
      setOpen(true);
    };

    const timer = window.setTimeout(openWhenDue, delay);
    window.addEventListener('scroll', openWhenDue, { passive: true });
    window.addEventListener('resize', openWhenDue);
    document.addEventListener('visibilitychange', openWhenDue);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', openWhenDue);
      window.removeEventListener('resize', openWhenDue);
      document.removeEventListener('visibilitychange', openWhenDue);
    };
  }, [canShowPopup, open, pathname]);

  // Rewrite only hash #contact anchors to the contact page.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest?.('a') as HTMLAnchorElement | null;
      if (!anchor || anchor.target === '_blank') return;

      const href = anchor.getAttribute('href');
      if (href !== '#contact' && !href?.startsWith('#contact?')) return;

      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      router.push('/contact');
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  useEffect(() => {
    document.body.classList.toggle('has-contact-modal', open);
    document.documentElement.classList.toggle('has-contact-modal', open);

    if (!open) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      return;
    }

    if (!canShowPopup) {
      setOpen(false);
      return;
    }

    const scrollY = window.scrollY;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.classList.remove('has-contact-modal');
      document.documentElement.classList.remove('has-contact-modal');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';

      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' });
      requestAnimationFrame(() => {
        html.style.scrollBehavior = prevBehavior;
      });
    };
  }, [canShowPopup, open]);

  const value = useMemo(
    () => ({ open, openModal, openPopupModal, closeModal }),
    [open, openModal, openPopupModal, closeModal],
  );

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      {canShowPopup && <ContactModal open={open} onClose={closeModal} onSubmitted={closeModal} />}
    </ContactModalContext.Provider>
  );
}

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) {
    throw new Error('useContactModal must be used within ContactModalProvider');
  }
  return ctx;
}
