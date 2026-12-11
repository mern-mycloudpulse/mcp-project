'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { homePage } from '@/data/homePage';

const DURATION = 7000;
const slides = homePage.hero.slides;
const caps = homePage.hero.caps;
const FIRST_SLIDE = slides[0]?.image;

function CapIcon({ slug }: { slug: string }) {
  if (slug === 'mobile-app-development') {
    return (
      <svg viewBox="0 0 32 32" fill="none">
        <rect className="i-phone" x="10" y="5" width="12" height="22" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M14 8h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle className="i-ping" cx="22.5" cy="9.5" r="2.2" fill="#2563eb" />
      </svg>
    );
  }
  if (slug === 'erp-and-crm-development') {
    return (
      <svg viewBox="0 0 32 32" fill="none">
        <circle className="i-node n1" cx="8" cy="11" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle className="i-node n2" cx="24" cy="11" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle className="i-node n3" cx="16" cy="23" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10.5 13.2 14 20.4M21.5 13.2 18 20.4M11 11h10" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  }
  if (slug === 'low-code-no-code-development') {
    return (
      <svg viewBox="0 0 32 32" fill="none">
        <rect x="5" y="8" width="22" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M11 26h10M16 22v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path className="i-scan" d="M8 13h16" stroke="#2563eb" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (
    slug === 'ai-powered-app-development' ||
    slug === 'agentic-ai' ||
    slug === 'generative-ai' ||
    slug === 'ai-automation' ||
    slug === 'ai-integration' ||
    slug === 'ai-development'
  ) {
    return (
      <svg viewBox="0 0 32 32" fill="none">
        <circle className="i-orbit" cx="16" cy="16" r="8.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 6" />
        <circle cx="16" cy="16" r="3.2" fill="#2563eb" />
        <path className="i-spark" d="M16 4v3M16 25v3M4 16h3M25 16h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none">
      <rect x="5" y="8" width="22" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 26h10M16 22v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path className="i-scan" d="M8 13h16" stroke="#2563eb" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [booted, setBooted] = useState(false);
  // First paint: only the LCP slide. Neighbors mount after idle / before the next advance.
  const [mountedSlides, setMountedSlides] = useState(() => new Set([0]));
  const capsRef = useRef<HTMLDivElement>(null);
  const slide = slides[index];

  const go = (next: number) => {
    setIndex((next + slides.length) % slides.length);
  };

  const scrollCaps = (dir: -1 | 1) => {
    const el = capsRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.85, 920);
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  const mountSlide = (i: number) => {
    setMountedSlides((prev) => {
      if (prev.has(i)) return prev;
      const next = new Set(prev);
      next.add(i);
      return next;
    });
  };

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setBooted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Keep the active slide mounted; warm neighbors only after the LCP image gets bandwidth.
  useEffect(() => {
    mountSlide(index);
    const next = (index + 1) % slides.length;
    const prev = (index - 1 + slides.length) % slides.length;
    const warm = () => {
      mountSlide(next);
      mountSlide(prev);
    };

    // Prefer idle time when available; fall back to a delayed timer.
    // Avoid `'x' in window` narrowing (makes the fallback branch `never` under DOM libs).
    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (idleWindow.requestIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(warm, { timeout: 2500 });
      return () => idleWindow.cancelIdleCallback?.(idleId);
    }

    const timer = window.setTimeout(warm, 1200);
    return () => window.clearTimeout(timer);
  }, [index]);

  // Preload next slide a bit before auto-advance so the crossfade is ready.
  useEffect(() => {
    const next = (index + 1) % slides.length;
    const timer = window.setTimeout(() => mountSlide(next), Math.max(0, DURATION - 1800));
    return () => window.clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    const el = capsRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const el = capsRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (!card) return;
    const left = card.offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft;
    el.scrollTo({ left: Math.max(0, left), behavior: index === 0 ? 'auto' : 'smooth' });
  }, [index]);

  useEffect(() => {
    const timer = window.setTimeout(() => go(index + 1), DURATION);
    return () => window.clearTimeout(timer);
  }, [index]);

  return (
    <section className={`hero${booted ? ' is-booted' : ''}`} aria-roledescription="carousel" aria-label={homePage.hero.ariaLabel}>
      {FIRST_SLIDE ? <link rel="preload" as="image" href={FIRST_SLIDE} fetchPriority="high" /> : null}
      {slides.map((item, i) => (
        <div key={item.label} className={`hero-media ${i === index ? 'is-on' : ''}`}>
          {mountedSlides.has(i) ? (
            <Image
              src={item.image}
              alt={item.title}
              fill
              priority={i === 0}
              loading={i === 0 || i === index ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : i === index ? 'auto' : 'low'}
              unoptimized
              decoding="async"
              sizes="100vw"
              className="hero-slide-img"
            />
          ) : null}
        </div>
      ))}
      <div className="hero-mask" />
      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-copy" key={slide.label}>
        <span className="hero-kicker">{slide.kicker}</span>
        <h1>{slide.title}</h1>
        <p>{slide.text}</p>
      </div>

      <div className="hero-bar">
        <Link className="btn hero-bar-cta" href={slide.href}>
          {slide.cta} <CtaArrowIcon />
        </Link>
        <div className="hero-progress" role="tablist" aria-label={homePage.hero.slidesAriaLabel}>
          {slides.map((item, i) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`hbar ${i === index ? 'active' : ''} ${i < index ? 'done' : ''}`}
              onClick={() => go(i)}
            >
              <span className="hbar-meta">
                <span className="hbar-num">{item.label}</span>
                <span className="hbar-name">{item.name}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <button className="hero-nav prev" type="button" aria-label="Previous slide" onClick={() => go(index - 1)}>
        ‹
      </button>
      <button className="hero-nav next" type="button" aria-label="Next slide" onClick={() => go(index + 1)}>
        ›
      </button>

      <div className="caps-shell">
        <button
          className="caps-nav caps-nav--prev"
          type="button"
          aria-label="Previous services"
          onClick={() => scrollCaps(-1)}
        >
          ‹
        </button>
        <div className="caps" ref={capsRef} tabIndex={0} aria-label="Service offerings">
          {caps.map((item) => (
            <Link key={item.slug} href={item.href} className={`cap-card cap-${item.slug}`}>
              <span className="cap-ico" aria-hidden="true">
                <CapIcon slug={item.slug} />
              </span>
              <span className="cap-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <em>
                  {item.viewLabel}
                  <CtaArrowIcon />
                </em>
              </span>
            </Link>
          ))}
        </div>
        <button
          className="caps-nav caps-nav--next"
          type="button"
          aria-label="Next services"
          onClick={() => scrollCaps(1)}
        >
          ›
        </button>
      </div>
    </section>
  );
}
