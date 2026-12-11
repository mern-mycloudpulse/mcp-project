'use client';

import { useLayoutEffect } from 'react';

type RevealVariant = 'up' | 'left' | 'right' | 'fade' | 'scale';

export function IndustryReveal({ pageId }: { pageId: string }) {
  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>(`[data-industry-page="${pageId}"]`);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!root || reduced || typeof IntersectionObserver === 'undefined') return;

    const managed: HTMLElement[] = [];
    const pendingReveal: HTMLElement[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) return;
          entry.target.classList.add('is-scroll-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );

    const register = (element: HTMLElement | null, variant: RevealVariant = 'up', delay = 0) => {
      // .lazy-mount sections hydrate later; mutating them first causes hydration mismatches.
      if (!element || element.hasAttribute('data-scroll-reveal-managed') || element.closest('.lazy-mount')) return;
      element.setAttribute('data-scroll-reveal-managed', 'true');
      element.classList.add('scroll-reveal', `scroll-reveal--${variant}`);
      element.style.setProperty('--scroll-reveal-delay', `${Math.min(delay, 480)}ms`);
      managed.push(element);

      if (element.getBoundingClientRect().top <= window.innerHeight * 0.92) {
        pendingReveal.push(element);
      } else {
        observer.observe(element);
      }
    };

    const unique = <T,>(items: T[]) => items.filter((item, index, all) => all.indexOf(item) === index);
    const outsideExplorer = (element: HTMLElement) => !element.closest('[class*="explorer"]');

    root.querySelectorAll<HTMLElement>('section, aside').forEach((section, sectionIndex) => {
      const className = section.className.toString().toLowerCase();
      if (className.includes('hero') || className.includes('banner')) return;

      const sectionHead = section.querySelector<HTMLElement>('[class*="sectionHead"]');
      if (sectionHead) {
        register(sectionHead, 'up', sectionIndex % 2 === 0 ? 0 : 35);
      } else if (!section.querySelector('[class*="introCopy"], [class*="closeCopy"], [class*="securityCopy"]')) {
        register(section.querySelector<HTMLElement>('h2'), 'up');
        register(section.querySelector<HTMLElement>('p'), 'up', 55);
      }

      register(section.querySelector<HTMLElement>('[class*="introCopy"], [class*="securityCopy"], [class*="closeCopy"]'), 'left', 40);
      register(section.querySelector<HTMLElement>('[class*="introMedia"], [class*="securityMedia"], [class*="closeMedia"], [class*="customerMedia"]'), 'right', 90);
      register(section.querySelector<HTMLElement>('[class*="closeCard"], [class*="panel"]:not(section):not([class*="explorer"])'), 'scale', 70);

      if (className.includes('showcase')) {
        register(section.querySelector<HTMLElement>('[class*="intro"]'), 'up', 20);
        unique([...section.querySelectorAll<HTMLElement>('article')])
          .filter(outsideExplorer)
          .slice(0, 6)
          .forEach((card, index) => register(card, 'up', 50 + index * 80));
      }

      register(section.querySelector<HTMLElement>('[class*="explorer"]'), 'up', 40);
      register(section.querySelector<HTMLElement>('[class*="panel"]:not([class*="explorer"])'), 'up', 50);
      register(section.querySelector<HTMLElement>('[class*="orbit"]'), 'scale', 60);
      register(section.querySelector<HTMLElement>('[class*="board"]'), 'up', 50);
      register(section.querySelector<HTMLElement>('[class*="closeCard"]'), 'scale', 40);
      unique([
        ...section.querySelectorAll<HTMLElement>(
          '[class*="solutionIconGrid"] article, [class*="featureGrid"] article, [class*="whyGrid"] article, [class*="audienceGrid"] li, [class*="chipList"] li, [class*="process"] li, [class*="customerGrid"] li, details',
        ),
      ])
        .slice(0, 28)
        .forEach((card, index) => register(card, 'up', 30 + (index % 8) * 50));

      unique([
        ...section.querySelectorAll<HTMLElement>('article, li, details, [class*="role"], [class*="card"]'),
      ])
        .filter((element) => outsideExplorer(element) && !element.closest('form, [aria-roledescription="carousel"], nav, header, footer'))
        .slice(0, 28)
        .forEach((card, index) => register(card, 'up', 35 + (index % 8) * 45));

      unique([...section.querySelectorAll<HTMLElement>(':scope .btn, :scope a.btn')])
        .slice(0, 3)
        .forEach((button, index) => register(button, 'fade', 100 + index * 55));
    });

    document.body.classList.add('scroll-reveal-ready');
    root.setAttribute('data-dating-motion', '');
    if (pageId === 'food-delivery-app-development') root.setAttribute('data-food-motion', '');

    let frame = 0;
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        pendingReveal.forEach((element) => element.classList.add('is-scroll-revealed'));
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeAttribute('data-dating-motion');
      root.removeAttribute('data-food-motion');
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
        element.removeAttribute('data-scroll-reveal-managed');
        element.style.removeProperty('--scroll-reveal-delay');
      });
    };
  }, [pageId]);

  return null;
}
