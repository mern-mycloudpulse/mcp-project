'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

type RevealVariant = 'up' | 'left' | 'right' | 'fade' | 'scale';

const MANAGED_ATTRIBUTE = 'data-scroll-reveal-managed';

function isHeroSection(section: HTMLElement) {
  const className = section.className.toString().toLowerCase();
  return className.includes('hero') || className.includes('banner');
}

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const scroller = document.scrollingElement ?? document.documentElement;
    scroller.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      document.body.classList.remove('scroll-reveal-ready');
      return;
    }

    const managed = new Set<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) return;
          const element = entry.target as HTMLElement;
          element.classList.add('is-scroll-revealed');
          observer.unobserve(element);
        });
      },
      {
        threshold: 0.01,
        // Reveal as soon as content nears the viewport (top margin also covers fast scrolls).
        rootMargin: '100000px 0px 12% 0px',
      },
    );

    const register = (element: HTMLElement | null, variant: RevealVariant, delay = 0) => {
      if (!element || element.hasAttribute(MANAGED_ATTRIBUTE)) return;
      if (element.closest('[data-no-scroll-reveal], header, footer, nav, form, .mega-shell, .drawer')) {
        return;
      }

      element.setAttribute(MANAGED_ATTRIBUTE, 'true');
      element.classList.add('scroll-reveal', `scroll-reveal--${variant}`);
      element.style.setProperty('--scroll-reveal-delay', `${Math.min(delay, 80)}ms`);
      managed.add(element);

      // Reveal early so sections appear as soon as they enter the viewport.
      if (element.getBoundingClientRect().top <= window.innerHeight * 1.05) {
        element.classList.add('is-scroll-revealed');
      } else {
        observer.observe(element);
      }
    };

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-scroll-reveal-scope] [data-reveal]').forEach((element) => {
        const requestedVariant = element.dataset.reveal;
        const variant: RevealVariant =
          requestedVariant === 'left' ||
          requestedVariant === 'right' ||
          requestedVariant === 'fade' ||
          requestedVariant === 'scale'
            ? requestedVariant
            : 'up';
        const requestedDelay = Number.parseInt(element.dataset.revealDelay ?? '0', 10);
        register(element, variant, Number.isFinite(requestedDelay) ? requestedDelay : 0);
      });

      document.querySelectorAll<HTMLElement>('main section').forEach((section, sectionIndex) => {
        if (
          isHeroSection(section) ||
          section.matches('[data-no-scroll-reveal]') ||
          section.closest('[data-scroll-reveal-scope]')
        ) return;

        const heading = section.querySelector<HTMLElement>('h2');
        register(heading, 'up');

        const headingGroup = heading?.closest<HTMLElement>(
          '[class*="head"], [class*="intro"], .wrap, .container',
        );
        const lead = headingGroup?.querySelector<HTMLElement>('p');
        if (lead && lead !== heading) register(lead, 'up', 20);

        const cards = Array.from(
          section.querySelectorAll<HTMLElement>(
            'article, .grid2 > *, .grid3 > *, .grid4 > *, .stats > *, [class*="stats"] > *',
          ),
        ).filter(
          (element, index, all) =>
            all.indexOf(element) === index &&
            !element.closest('[data-no-scroll-reveal], form, [aria-roledescription="carousel"]'),
        );

        cards.slice(0, 16).forEach((card, index) => {
          register(card, 'up', (index % 6) * 15);
        });

        const media = Array.from(
          section.querySelectorAll<HTMLElement>('figure, [class*="visual"], [class*="media"]'),
        ).filter((element) => !element.closest('article, [data-no-scroll-reveal]'));

        media.slice(0, 2).forEach((element, index) => {
          register(element, (sectionIndex + index) % 2 === 0 ? 'right' : 'left', 20 + index * 15);
        });
      });

      document.body.classList.add('scroll-reveal-ready');
    };

    let scanFrame = 0;
    let idleHandle = 0;
    const main = document.querySelector('main');
    const mutationObserver = new MutationObserver(() => {
      window.cancelAnimationFrame(scanFrame);
      scanFrame = window.requestAnimationFrame(scan);
    });

    // Server-rendered sections inside Suspense hydrate after this effect; touching their DOM
    // earlier causes hydration mismatches, so wait for load + idle before the first scan.
    const start = () => {
      scanFrame = window.requestAnimationFrame(scan);
      if (main) mutationObserver.observe(main, { childList: true, subtree: true });
    };
    const scheduleStart = () => {
      idleHandle =
        typeof window.requestIdleCallback === 'function'
          ? window.requestIdleCallback(start, { timeout: 1500 })
          : window.setTimeout(start, 200);
    };

    if (document.readyState === 'complete') scheduleStart();
    else window.addEventListener('load', scheduleStart, { once: true });

    return () => {
      window.removeEventListener('load', scheduleStart);
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleHandle);
      window.clearTimeout(idleHandle);
      window.cancelAnimationFrame(scanFrame);
      mutationObserver.disconnect();
      observer.disconnect();
      document.body.classList.remove('scroll-reveal-ready');
      managed.forEach((element) => {
        element.classList.remove(
          'scroll-reveal',
          'scroll-reveal--up',
          'scroll-reveal--left',
          'scroll-reveal--right',
          'scroll-reveal--fade',
          'scroll-reveal--scale',
          'is-scroll-revealed',
        );
        element.removeAttribute(MANAGED_ATTRIBUTE);
        element.style.removeProperty('--scroll-reveal-delay');
      });
    };
  }, [pathname]);

  return null;
}
