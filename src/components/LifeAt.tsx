'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { homePage } from '@/data/homePage';

const { lifeAt } = homePage;
const columns = lifeAt.columns;

type Col = (typeof columns)[number];
type LifeImage = { src: string; alt: string };

const lifeImagePairs: readonly (readonly [LifeImage, LifeImage])[] = [
  [
    { src: '/images/life/1.webp', alt: 'Life at MyCloudPulse team moment 1' },
    { src: '/images/life/1a.webp', alt: 'Life at MyCloudPulse team moment 1 alternate' },
  ],
  [
    { src: '/images/life/2.webp', alt: 'Life at MyCloudPulse team moment 2' },
    { src: '/images/life/2b.webp', alt: 'Life at MyCloudPulse team moment 2 alternate' },
  ],
  [
    { src: '/images/life/3.webp', alt: 'Life at MyCloudPulse team moment 3' },
    { src: '/images/life/3c.webp', alt: 'Life at MyCloudPulse team moment 3 alternate' },
  ],
  [
    { src: '/images/life/4.webp', alt: 'Life at MyCloudPulse team moment 4' },
    { src: '/images/life/4d.webp', alt: 'Life at MyCloudPulse team moment 4 alternate' },
  ],
  [
    { src: '/images/life/5.webp', alt: 'Life at MyCloudPulse team moment 5' },
    { src: '/images/life/5e.webp', alt: 'Life at MyCloudPulse team moment 5 alternate' },
  ],
  [
    { src: '/images/life/6.webp', alt: 'Life at MyCloudPulse team moment 6' },
    { src: '/images/life/6f.webp', alt: 'Life at MyCloudPulse team moment 6 alternate' },
  ],
  [
    { src: '/images/life/7.webp', alt: 'Life at MyCloudPulse team moment 7' },
    { src: '/images/life/7g.webp', alt: 'Life at MyCloudPulse team moment 7 alternate' },
  ],
  [
    { src: '/images/life/8.webp', alt: 'Life at MyCloudPulse team moment 8' },
    { src: '/images/life/8h.webp', alt: 'Life at MyCloudPulse team moment 8 alternate' },
  ],
];

const slotIntervals = [4000, 4500, 5000, 4300, 4800, 4600, 4200];
const preloadCache = new Map<string, Promise<void>>();

function preloadImage(src: string) {
  const cached = preloadCache.get(src);
  if (cached) return cached;

  const promise = new Promise<void>((resolve) => {
    const image = new window.Image();
    image.decoding = 'async';
    const done = () => resolve();
    image.addEventListener('load', done, { once: true });
    image.addEventListener('error', done, { once: true });
    image.src = src;
    if (image.complete && image.naturalWidth > 0) resolve();
  });

  preloadCache.set(src, promise);
  return promise;
}

type FlipPhase = 'idle' | 'out' | 'in';

function usePreferFlatImages() {
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px), (prefers-reduced-motion: reduce)');
    const update = () => setFlat(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return flat;
}

function LifeImageSwitcher({
  slotId,
  enabled,
  preferFlat,
}: {
  slotId: number;
  enabled: boolean;
  preferFlat: boolean;
}) {
  const pair = lifeImagePairs[slotId % lifeImagePairs.length];
  const rootRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const [flipPhase, setFlipPhase] = useState<FlipPhase>('idle');
  const firstChange = useRef(true);
  const nextImageIndex = useRef(imageIndex);
  const activeImage = pair[imageIndex];
  const interval = slotIntervals[slotId % slotIntervals.length] + (slotId >= 7 ? 120 : 0);
  const startDelay = (slotId * 90) % 540;
  const canFlip = enabled && isVisible;

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: '80px 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!canFlip || flipPhase !== 'idle') return;

    let disposed = false;
    const delay = firstChange.current ? interval + startDelay : interval;
    const timer = window.setTimeout(() => {
      const nextIndex = (imageIndex + 1) % pair.length;
      void preloadImage(pair[nextIndex].src).then(() => {
        if (disposed) return;
        firstChange.current = false;
        nextImageIndex.current = nextIndex;
        if (preferFlat) {
          setImageIndex(nextIndex);
          return;
        }
        setFlipPhase('out');
      });
    }, delay);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
    };
  }, [canFlip, flipPhase, imageIndex, interval, pair, preferFlat, startDelay]);

  const handleFlipComplete = () => {
    if (flipPhase === 'out') {
      const nextIndex = nextImageIndex.current;
      setImageIndex(nextIndex);
      setFlipPhase('in');
      return;
    }

    if (flipPhase === 'in') setFlipPhase('idle');
  };

  return (
    <figure ref={rootRef} className={`life-photo-switcher${preferFlat ? ' is-flat' : ''}`}>
      <span className="life-photo-sizer" aria-hidden="true" />
      <motion.img
        key={activeImage.src}
        className="life-rotating-image"
        src={activeImage.src}
        alt={activeImage.alt}
        loading={slotId < 4 ? 'eager' : 'lazy'}
        decoding="async"
        initial={preferFlat ? false : flipPhase === 'in' ? { opacity: 0, rotateY: -90 } : false}
        animate={
          preferFlat
            ? { opacity: 1, rotateY: 0 }
            : flipPhase === 'out'
              ? { opacity: 0, rotateY: 90 }
              : { opacity: 1, rotateY: 0 }
        }
        transition={{
          duration: preferFlat ? 0.2 : 0.32,
          ease: flipPhase === 'out' ? [0.4, 0, 1, 1] : [0, 0, 0.2, 1],
        }}
        onAnimationComplete={preferFlat ? undefined : handleFlipComplete}
      />
    </figure>
  );
}

function ColCard({
  col,
  slotStart,
  enabled,
  preferFlat,
}: {
  col: Col;
  slotStart: number;
  enabled: boolean;
  preferFlat: boolean;
}) {
  if (col.kind === 'hangout') {
    return (
      <div className="life-col">
        <div className="life-hangout">
          <h3>{lifeAt.hangoutTitle}</h3>
        </div>
        <LifeImageSwitcher slotId={slotStart} enabled={enabled} preferFlat={preferFlat} />
      </div>
    );
  }

  if (col.kind === 'anniv') {
    return (
      <div className="life-col">
        <blockquote className="life-quote">{lifeAt.quote}</blockquote>
        <div className="life-anniv">
          <LifeImageSwitcher slotId={slotStart} enabled={enabled} preferFlat={preferFlat} />
          <h3>
            {lifeAt.anniversaryTitleBefore} <span>{lifeAt.anniversaryHighlight}</span>{' '}
            {lifeAt.anniversaryTitleAfter}
          </h3>
        </div>
      </div>
    );
  }

  return (
    <div className="life-col">
      {col.shots.map((shot, index) => (
        <LifeImageSwitcher
          key={`${shot.alt}-${slotStart + index}`}
          slotId={slotStart + index}
          enabled={enabled}
          preferFlat={preferFlat}
        />
      ))}
    </div>
  );
}

function photoCount(col: Col) {
  if (col.kind === 'photos') return col.shots.length;
  return col.kind === 'hangout' || col.kind === 'anniv' ? 1 : 0;
}

export function LifeAt({ title = lifeAt.title }: { title?: string } = {}) {
  const reduceMotion = useReducedMotion();
  const preferFlat = usePreferFlatImages();
  const sectionRef = useRef<HTMLElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [reduceReady, setReduceReady] = useState(false);
  // Duplicate strip keeps seamless CSS auto-scroll; browser cache + per-slot visibility limit network cost.
  const strip = useMemo(() => [...columns, ...columns], []);
  let nextSlot = 0;
  const renderedColumns = strip.map((col, index) => {
    const slotStart = nextSlot;
    nextSlot += photoCount(col);
    return { col, index, slotStart };
  });

  useEffect(() => {
    setReduceReady(true);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsNearViewport(entry.isIntersecting),
      { rootMargin: '120px 0px', threshold: 0.01 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Keep SSR/client markup identical until after mount (useReducedMotion is null on server).
  const reduce = reduceReady ? Boolean(reduceMotion) : false;
  const rotationEnabled = isNearViewport && !reduce;

  return (
    <section ref={sectionRef} className="life">
      <div className="wrap life-head">
        <h2>{title}</h2>
        <Link className="life-link" href={lifeAt.linkHref}>
          {lifeAt.linkLabel} <CtaArrowIcon />
        </Link>
      </div>

      <div className="life-marquee">
        <div className={`life-track${reduce ? ' is-static' : ''}`}>
          {renderedColumns.map(({ col, index, slotStart }) => (
            <ColCard
              col={col}
              key={`${col.kind}-${index}`}
              slotStart={slotStart}
              enabled={rotationEnabled}
              preferFlat={preferFlat}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
