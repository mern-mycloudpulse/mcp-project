'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import Image from 'next/image';
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { heroImageSrc } from '@/lib/heroImageSrc';
import { ContactPopupButton } from '@/components/ContactPopupButton';
import styles from './ServiceHero.module.scss';
 
export type ServiceHeroCta = {
  label: ReactNode;
} & ({ action: 'contact-popup' } | {
  href: string;
  ariaLabel?: string;
  target?: '_blank' | '_self';
});

export type ServiceHeroProps = {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  videoSrc?: string;
  posterImage?: string;
  avifPosterImage?: string;
  posterAlt?: string;
  backgroundImage?: string;
  backgroundPosition?: string;
  overlay?: string;
  overlayOpacity?: number;
  overlayGradient?: string;
  primaryCta?: ServiceHeroCta;
  secondaryCta?: ServiceHeroCta;
  alignment?: 'left' | 'center';
  contentWidth?: string;
  className?: string;
  headingId?: string;
  children?: ReactNode;
  aside?: ReactNode;
  fitViewport?: boolean;
  tone?: 'dark' | 'light';
  highlights?: string[];
  revealOnLoad?: boolean;
  /** Skip Next.js image optimization (use for pre-compressed WebP assets). */
  unoptimizedImage?: boolean;
  /**
   * Progressive/chunked hero video loading. Mounts the source sooner and uses
   * preload="auto" so browsers can stream via HTTP range requests.
   */
  progressiveVideo?: boolean;
};

type HeroStyle = CSSProperties & {
  '--service-hero-content-width'?: string;
  '--service-hero-media-position'?: string;
  '--service-hero-overlay'?: string;
  '--service-hero-overlay-opacity'?: number;
};

function HeroLink({ cta, secondary = false }: { cta: ServiceHeroCta; secondary?: boolean }) {
  const className = secondary ? styles.secondaryCta : 'btn';
  if ('action' in cta) {
    return <ContactPopupButton className={className}>{cta.label} <CtaArrowIcon /></ContactPopupButton>;
  }
  const externalProps = cta.target === '_blank' ? { rel: 'noreferrer' } : {};

  return (
    <a
      className={className}
      href={cta.href}
      aria-label={cta.ariaLabel}
      target={cta.target}
      {...externalProps}
    >
      {cta.label} <CtaArrowIcon />
    </a>
  );
}

export function ServiceHero({
  title,
  description,
  eyebrow,
  videoSrc,
  posterImage,
  avifPosterImage,
  posterAlt = '',
  backgroundImage,
  backgroundPosition = 'center',
  overlay,
  overlayOpacity = 1,
  overlayGradient,
  primaryCta,
  secondaryCta,
  alignment = 'left',
  contentWidth = '640px',
  className = '',
  headingId,
  children,
  aside,
  fitViewport = false,
  tone = 'dark',
  highlights,
  revealOnLoad = false,
  // Pre-compressed service/marketing WebPs: skip Next re-encode by default.
  unoptimizedImage = true,
  progressiveVideo = false,
}: ServiceHeroProps) {
  const generatedHeadingId = useId();
  const resolvedHeadingId = headingId ?? `service-hero-${generatedHeadingId.replace(/:/g, '')}`;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const [videoMounted, setVideoMounted] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const fallbackImageRaw = posterImage ?? backgroundImage;
  const fallbackImage = fallbackImageRaw ? heroImageSrc(fallbackImageRaw) : fallbackImageRaw;
  const placeholderHero = typeof fallbackImageRaw === 'string' && fallbackImageRaw.endsWith('/image-placeholder.svg');
  const posterClassName = `${styles.poster}${videoPlaying ? ` ${styles.posterHidden}` : ''}`;
  const defaultOverlay = 'linear-gradient(270deg, rgba(7, 20, 40, .18) 5%, rgba(8, 22, 43, .82) 50%, #08162b 94%)';

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setMotionAllowed(!mediaQuery.matches);

    updateMotionPreference();
    mediaQuery.addEventListener('change', updateMotionPreference);
    return () => mediaQuery.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    if (!videoSrc) return;
    // Progressive heroes start sooner so range-request chunks can buffer early.
    // Other heroes keep a short delay so LCP poster isn't competing immediately.
    const delayMs = progressiveVideo ? 180 : 1200;
    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const mount = () => setVideoMounted(true);
    const requestIdle =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback.bind(window)
        : null;
    const cancelIdle =
      typeof window.cancelIdleCallback === 'function'
        ? window.cancelIdleCallback.bind(window)
        : null;

    if (progressiveVideo && requestIdle) {
      idleId = requestIdle(mount, { timeout: delayMs });
    } else {
      timeoutId = window.setTimeout(mount, delayMs);
    }

    return () => {
      if (idleId !== undefined && cancelIdle) cancelIdle(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [videoSrc, progressiveVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoMounted || !motionAllowed) return;

    const play = () => {
      video.play()
        .then(() => setVideoPlaying(true))
        .catch(() => undefined);
    };

    if (video.readyState >= 2) play();
    else video.addEventListener('loadeddata', play, { once: true });

    // Kick progressive/chunked download via HTTP range requests.
    video.load();
  }, [videoMounted, motionAllowed, videoSrc]);

  const heroStyle: HeroStyle = {
    '--service-hero-content-width': contentWidth,
    '--service-hero-media-position': backgroundPosition,
    '--service-hero-overlay': overlayGradient ?? overlay ?? defaultOverlay,
    '--service-hero-overlay-opacity': overlayOpacity,
  };

  return (
    <section
      className={[
        styles.hero,
        alignment !== 'left' ? styles[alignment] : null,
        tone === 'light' ? styles.light : null,
        fitViewport ? styles.viewport : null,
        className || null,
      ].filter(Boolean).join(' ')}
      style={heroStyle}
      aria-labelledby={resolvedHeadingId}
      data-hero-reveal={revealOnLoad ? '' : undefined}
    >
      <div
        className={styles.media}
        aria-hidden={posterAlt ? undefined : true}
        data-hero-reveal-item={revealOnLoad ? 'media' : undefined}
        style={
          fallbackImage
            ? {
                backgroundImage: `url("${fallbackImage}")`,
                backgroundSize: 'cover',
                backgroundPosition: backgroundPosition,
                backgroundRepeat: 'no-repeat',
              }
            : undefined
        }
      >
        {fallbackImage ? (
          avifPosterImage ? (
            <>
              <link rel="preload" as="image" href={avifPosterImage} type="image/avif" fetchPriority="high" />
              <link rel="preload" as="image" href={fallbackImage} fetchPriority="high" />
              <picture>
                <source srcSet={avifPosterImage} type="image/avif" />
                <img
                  className={posterClassName}
                  src={fallbackImage}
                  alt={posterAlt}
                  decoding="sync"
                  loading="eager"
                  fetchPriority="high"
                />
              </picture>
            </>
          ) : unoptimizedImage || placeholderHero ? (
            <>
              <link rel="preload" as="image" href={fallbackImage} fetchPriority="high" />
              <img
                className={posterClassName}
                src={fallbackImage}
                alt={posterAlt}
                decoding="sync"
                loading="eager"
                fetchPriority="high"
              />
            </>
          ) : (
            <Image
              className={posterClassName}
              src={fallbackImage}
              alt={posterAlt}
              fill
              priority
              fetchPriority="high"
              quality={90}
              sizes="100vw"
            />
          )
        ) : null}
        {videoSrc && motionAllowed && videoAvailable && videoMounted ? (
          <video
            ref={videoRef}
            className={`${styles.video}${videoPlaying ? ` ${styles.videoVisible}` : ''}`}
            autoPlay
            muted
            loop
            playsInline
            preload={progressiveVideo ? 'auto' : 'metadata'}
            poster={posterImage}
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setVideoPlaying(true)}
            onError={() => setVideoAvailable(false)}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : null}
      </div>

      <span className={styles.overlay} aria-hidden="true" />

      <div className={`wrap ${styles.inner}${aside ? ` ${styles.split}` : ''}`}>
        <div className={styles.copy}>
          {eyebrow ? <span className={styles.eyebrow} data-hero-reveal-item={revealOnLoad ? 'eyebrow' : undefined}>{eyebrow}</span> : null}
          <h1 id={resolvedHeadingId} data-hero-reveal-item={revealOnLoad ? 'title' : undefined}>{title}</h1>
          {description ? (
            typeof description === 'string'
              ? <p className={styles.description} data-hero-reveal-item={revealOnLoad ? 'description' : undefined}>{description}</p>
              : <div className={styles.description} data-hero-reveal-item={revealOnLoad ? 'description' : undefined}>{description}</div>
          ) : null}
          {highlights?.length ? (
            <ul className={styles.highlights} data-hero-reveal-item={revealOnLoad ? 'description' : undefined}>
              {highlights.map((item) => (
                <li key={item}>
                  <span className={styles.check} aria-hidden="true">
                    <svg viewBox="0 0 16 16">
                      <path d="M3.2 8.2 6.3 11.2 12.8 4.6" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          {primaryCta || secondaryCta ? (
            <div className={styles.actions} data-hero-reveal-item={revealOnLoad ? 'actions' : undefined}>
              {primaryCta ? <HeroLink cta={primaryCta} /> : null}
              {secondaryCta ? <HeroLink cta={secondaryCta} secondary /> : null}
            </div>
          ) : null}
          {children}
        </div>
        {aside ? <div className={styles.aside} data-hero-reveal-item={revealOnLoad ? 'media' : undefined}>{aside}</div> : null}
      </div>
    </section>
  );
}
