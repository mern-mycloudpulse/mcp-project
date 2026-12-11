'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LazyImage } from '@/components/LazyImage';
import { testimonials, type Testimonial } from '@/data/testimonials';
import styles from './TestimonialsCarousel.module.scss';

const INTRO =
  'Discover what our clients have to say about working with MyCloudPulse and how our teams helped turn their digital ideas into reliable, scalable products.';
const DEFAULT_AVATAR = '/images/testimonials/default-avatar.svg';

function ClientAvatar({ name, image }: { name: string; image?: string }) {
  const [src, setSrc] = useState(image || DEFAULT_AVATAR);

  return (
    <LazyImage
      className={styles.avatar}
      src={src}
      alt={`${name} profile`}
      onError={() => {
        if (src !== DEFAULT_AVATAR) setSrc(DEFAULT_AVATAR);
      }}
    />
  );
}

export function TestimonialsCarousel({
  className = '',
  compactSpacing = false,
  hideEyebrow = false,
  hideRatingSummary = false,
  centerHeader = false,
  flatCards = false,
  lastTestimonialTitle,
  firstTestimonialTitles,
  heading = 'Testimonials- Hear From Our Clients',
  scrollReveal = false,
  items,
}: {
  className?: string;
  compactSpacing?: boolean;
  hideEyebrow?: boolean;
  hideRatingSummary?: boolean;
  centerHeader?: boolean;
  flatCards?: boolean;
  lastTestimonialTitle?: string;
  firstTestimonialTitles?: string[];
  heading?: string;
  scrollReveal?: boolean;
  items?: Testimonial[];
} = {}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollSettleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Fixed ids: useId shifts under next/dynamic (server-only PreloadChunks sibling). One carousel per page.
  const headingId = 'client-testimonials-title';
  const trackId = 'client-testimonials-track';
  const [visibleCount, setVisibleCount] = useState(2);
  const [activePage, setActivePage] = useState(0);
  const sourceList = items && items.length > 0 ? items : testimonials;
  const orderedTestimonials = firstTestimonialTitles?.length
    ? [
        ...firstTestimonialTitles.flatMap((title) => sourceList.filter((review) => review.title === title)),
        ...sourceList.filter((review) => !firstTestimonialTitles.includes(review.title)),
      ]
    : sourceList;
  const visibleTestimonials = lastTestimonialTitle
    ? [
        ...orderedTestimonials.filter((review) => review.title !== lastTestimonialTitle),
        ...orderedTestimonials.filter((review) => review.title === lastTestimonialTitle),
      ]
    : orderedTestimonials;
  const pageCount = Math.max(1, Math.ceil(visibleTestimonials.length / visibleCount));

  useEffect(() => {
    const singleCard = window.matchMedia('(max-width: 620px)');
    const update = () => setVisibleCount(singleCard.matches ? 1 : 2);
    update();
    singleCard.addEventListener('change', update);
    return () => singleCard.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (scrollSettleTimer.current !== null) clearTimeout(scrollSettleTimer.current);
    setActivePage(0);
    trackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  }, [visibleCount]);

  useEffect(() => () => {
    if (scrollSettleTimer.current !== null) clearTimeout(scrollSettleTimer.current);
  }, []);

  const goToPage = (page: number) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const nextPage = Math.max(0, Math.min(page, pageCount - 1));
    const firstCard = Math.min(nextPage * visibleCount, visibleTestimonials.length - visibleCount);
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (scrollSettleTimer.current !== null) clearTimeout(scrollSettleTimer.current);
    setActivePage(nextPage);
    track.scrollTo({
      left: firstCard * (card.getBoundingClientRect().width + gap),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleScroll = () => {
    if (scrollSettleTimer.current !== null) clearTimeout(scrollSettleTimer.current);
    // Ignore intermediate positions during smooth navigation and touch scrolling.
    scrollSettleTimer.current = setTimeout(() => {
      scrollSettleTimer.current = null;
      const track = trackRef.current;
      const card = track?.firstElementChild as HTMLElement | null;
      if (!track || !card) return;
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const cardIndex = track.scrollLeft / (card.getBoundingClientRect().width + gap);
      let nearestPage = 0;
      let nearestDistance = Infinity;
      for (let page = 0; page < pageCount; page += 1) {
        const firstCard = Math.min(page * visibleCount, visibleTestimonials.length - visibleCount);
        const distance = Math.abs(cardIndex - firstCard);
        if (distance < nearestDistance) {
          nearestPage = page;
          nearestDistance = distance;
        }
      }
      setActivePage(nearestPage);
    }, 150);
  };

  const progressStyle = {
    '--testimonial-progress': `${((activePage + 1) / pageCount) * 100}%`,
  } as CSSProperties;

  return (
    <section
      className={`${styles.section} ${compactSpacing ? styles.compactSpacing : ''}${flatCards ? ` ${styles.flatCards}` : ''}${className ? ` ${className}` : ''}`}
      aria-labelledby={headingId}
      aria-roledescription="carousel"
    >
      <div className={`wrap ${styles.inner}`}>
        <div className={`${styles.header}${centerHeader ? ` ${styles.centeredHeader}` : ''}`} data-reveal={scrollReveal ? 'up' : undefined}>
          <div className={styles.headingGroup}>
            {!hideEyebrow && <span className={styles.eyebrow}>Client testimonials</span>}
            <h2 id={headingId}>{heading}</h2>
            <p>{INTRO}</p>
          </div>
          {!hideRatingSummary ? (
            <div className={styles.headerAside} aria-label="GoodFirms review summary">
              <strong>5.0</strong>
              <span>Verified on GoodFirms</span>
            </div>
          ) : null}
        </div>

        <div className={styles.sliderVisual}>
          <div
            id={trackId}
            ref={trackRef}
            className={styles.track}
            tabIndex={0}
            aria-label="Verified client reviews"
            onScroll={handleScroll}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === 'ArrowRight') {
                event.preventDefault();
                goToPage(activePage + 1);
              }
              if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goToPage(activePage - 1);
              }
            }}
          >
            {visibleTestimonials.map((review, index) => (
              <article
                className={styles.card}
                key={review.title}
                data-reveal={scrollReveal ? 'up' : undefined}
                data-reveal-delay={scrollReveal ? (index % 2) * 80 : undefined}
                aria-roledescription="slide"
                aria-label={`Review ${index + 1} of ${visibleTestimonials.length}: ${review.title}`}
              >
                <span className={styles.quoteIcon} aria-hidden="true">“</span>
                <div className={styles.cardTop}>
                  <div className={styles.rating} aria-label={`${review.rating} out of 5 stars`}>
                    <span aria-hidden="true">★★★★★</span>
                    <b>{review.rating.toFixed(1)}</b>
                  </div>
                  <span className={styles.source}>Verified review on <b>{review.source}</b></span>
                </div>

                <h3>{review.title}</h3>
                <blockquote>“{review.excerpt}”</blockquote>
                <div className={styles.context}>
                  <span>Service</span>
                  <strong>{review.service}</strong>
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.person}>
                    <ClientAvatar name={review.name} image={review.image} />
                    <div>
                      <strong>{review.name}</strong>
                      <span>{review.role ?? 'Verified client'}</span>
                      <small>{review.date}</small>
                    </div>
                  </div>
                  <a
                    className={styles.reviewLink}
                    href={review.reviewUrl}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    aria-label={`Read the full ${review.title} review on GoodFirms`}
                  >
                    Read Full Review <CtaArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {visibleTestimonials.length > visibleCount ? <div className={styles.controls}>
          <div className={styles.count} aria-live="polite">
            <strong>{String(activePage + 1).padStart(2, '0')}</strong>
            <span>/</span>
            <span>{String(pageCount).padStart(2, '0')}</span>
          </div>
          <div className={styles.progress} style={progressStyle} aria-hidden="true"><span /></div>
          <div className={styles.arrows}>
            <button type="button" aria-label="Previous testimonials" aria-controls={trackId} onClick={() => goToPage(activePage - 1)} disabled={activePage === 0}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg>
            </button>
            <button type="button" aria-label="Next testimonials" aria-controls={trackId} onClick={() => goToPage(activePage + 1)} disabled={activePage === pageCount - 1}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg>
            </button>
          </div>
        </div> : null}
      </div>
    </section>
  );
}
