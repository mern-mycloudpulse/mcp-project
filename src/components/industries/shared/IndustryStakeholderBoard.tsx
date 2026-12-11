'use client';

import { IndustryImage } from './IndustryImage';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import styles from '@/components/industries/dating/DatingStakeholder.module.scss';

function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number, count: number, select: (next: number) => void, prefix: string) {
  let next = index;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count;
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = count - 1;
  else return;
  event.preventDefault();
  select(next);
  document.getElementById(`${prefix}-${next}`)?.focus();
}

/** Shared board UI used by all industry experience pages (dating styles as the default look). */
export function IndustryStakeholderBoard({ content }: { content: IndustryPageData }) {
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState({ left: false, right: false });
  const panel = content.stakeholders.panels[active];
  const prefix = `${content.slug}-panel`;
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const panels = content.stakeholders.panels;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      setScrollable({
        left: track.scrollLeft > 1,
        right: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
      });
      const cards = [...track.querySelectorAll<HTMLElement>('[data-feature-card]')];
      if (!cards.length) return;
      const mid = track.scrollLeft + track.clientWidth * 0.5;
      let next = 0;
      cards.forEach((card, index) => {
        if (card.offsetLeft <= mid) next = index;
      });
      setActive((current) => (current === next ? current : next));
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', update);
    };
  }, [panels.length]);

  const selectPanel = (index: number) => {
    setActive(index);
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(`[data-feature-card="${index}"]`);
    if (!track || !card) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({
      left: card.offsetLeft - 12,
      behavior: motion ? 'auto' : 'smooth',
    });
  };

  const scrollCards = (direction: number) => {
    selectPanel(Math.min(panels.length - 1, Math.max(0, active + direction)));
  };

  return (
    <div className={styles.board}>
      <div className={styles.roles} role="tablist" aria-label={`${content.menuLabel} platform applications`}>
        {panels.map((item, index) => (
          <button
            key={item.id}
            id={`${prefix}-${index}`}
            className={`${styles.role} ${styles.roleAutoHeight}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${prefix}-view`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => selectPanel(index)}
            onKeyDown={(event) => moveTab(event, index, panels.length, selectPanel, prefix)}
          >
            <span className={styles.roleName}>{item.label}</span>
          </button>
        ))}
      </div>

      <div id={`${prefix}-view`} role="tabpanel" aria-labelledby={`${prefix}-${active}`} className={styles.stage} key={panel.id}>
        <div className={styles.photo}>
          <IndustryImage src={panel.image} alt={panel.imageAlt} fill sizes="(max-width: 860px) 92vw, 34vw" loading="lazy" style={{ objectFit: 'cover' }} />
        </div>
        <div className={styles.slip}>
          <h3>{panel.label}</h3>
          <p>{panel.intro}</p>
          <ul className={styles.list}>
            {panel.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </div>

      <div className={styles.mobileCarousel} aria-label={`${content.menuLabel} platform features`}>
        <div className={styles.mobileCarouselBar}>
          <button
            type="button"
            className={styles.mobileCarouselArrow}
            aria-label="Previous feature card"
            aria-controls={trackId}
            disabled={!scrollable.left && active === 0}
            onClick={() => scrollCards(-1)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg>
          </button>
          <p className={styles.mobileCarouselStatus} aria-live="polite">
            {active + 1} / {panels.length}
          </p>
          <button
            type="button"
            className={styles.mobileCarouselArrow}
            aria-label="Next feature card"
            aria-controls={trackId}
            disabled={!scrollable.right && active === panels.length - 1}
            onClick={() => scrollCards(1)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg>
          </button>
        </div>
        <div id={trackId} className={styles.mobileCarouselTrack} ref={trackRef}>
          {panels.map((item, index) => (
            <article key={item.id} className={styles.mobileCarouselCard} data-feature-card={index} aria-label={item.label}>
              <h3>{item.label}</h3>
              <p>{item.intro}</p>
              <ul className={styles.mobileCheckList}>
                {item.points.map((point) => (
                  <li key={point}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M5 12.5 10 17.5 19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
