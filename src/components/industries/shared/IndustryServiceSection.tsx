'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import { IndustryContactCta } from './IndustryContactCta';
import styles from './IndustryExperiencePage.module.scss';
import { IndustryImage } from './IndustryImage';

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

function cardScrollTop(scroller: HTMLElement, card: HTMLElement) {
  return card.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
}

function ServiceExplorer({ content }: { content: IndustryPageData }) {
  const [active, setActive] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const programmatic = useRef(false);
  const finishTimer = useRef<number | null>(null);
  const prefix = `${content.slug}-service`;

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const syncActive = () => {
      if (programmatic.current) return;
      const cards = [...scroller.querySelectorAll<HTMLElement>('article')];
      const scrollerTop = scroller.getBoundingClientRect().top;
      let next = 0;
      cards.forEach((card, index) => {
        if (card.getBoundingClientRect().top - scrollerTop <= scroller.clientHeight * 0.45) next = index;
      });
      setActive((current) => (current === next ? current : next));
    };
    const finishProgrammatic = () => {
      if (!programmatic.current) return;
      programmatic.current = false;
      scroller.style.scrollSnapType = '';
      if (finishTimer.current !== null) {
        window.clearTimeout(finishTimer.current);
        finishTimer.current = null;
      }
      syncActive();
    };
    scroller.addEventListener('scroll', syncActive, { passive: true });
    scroller.addEventListener('scrollend', finishProgrammatic);
    return () => {
      scroller.removeEventListener('scroll', syncActive);
      scroller.removeEventListener('scrollend', finishProgrammatic);
      if (finishTimer.current !== null) window.clearTimeout(finishTimer.current);
    };
  }, []);

  const showService = (index: number) => {
    setActive(index);
    const scroller = scrollerRef.current;
    const card = scroller?.querySelector<HTMLElement>(`#${prefix}-card-${index}`);
    if (!scroller || !card) return;
    const top = cardScrollTop(scroller, card);
    if (Math.abs(scroller.scrollTop - top) < 2) return;
    programmatic.current = true;
    scroller.style.scrollSnapType = 'none';
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollTo({ top, behavior: motion ? 'auto' : 'smooth' });
    if (finishTimer.current !== null) window.clearTimeout(finishTimer.current);
    finishTimer.current = window.setTimeout(() => {
      if (!programmatic.current) return;
      programmatic.current = false;
      scroller.style.scrollSnapType = '';
      finishTimer.current = null;
    }, motion ? 80 : 450);
  };

  return (
    <div className={styles.explorer}>
      <div className={styles.explorerSidebar}>
        <div role="tablist" aria-label={`${content.menuLabel} development services`} aria-orientation="vertical">
          {content.services.items.map((service, index) => (
            <button
              key={service.title}
              id={`${prefix}-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls={`${prefix}-card-${index}`}
              tabIndex={index === active ? 0 : -1}
              className={index === active ? styles.explorerTabActive : undefined}
              onClick={() => showService(index)}
              onKeyDown={(event) => moveTab(event, index, content.services.items.length, showService, prefix)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {service.title}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.explorerPanels} ref={scrollerRef} tabIndex={0} aria-label="Scroll to read every service">
        {content.services.items.map((service, index) => {
          // Only the active card + neighbors fetch images (avoids 6× full WebPs at once).
          const shouldLoad = Math.abs(index - active) <= 1;
          return (
            <article
              key={service.title}
              id={`${prefix}-card-${index}`}
              aria-labelledby={`${prefix}-${index}`}
              className={index === active ? styles.explorerCardActive : undefined}
            >
              {shouldLoad ? (
                <span className={styles.explorerMedia} aria-hidden={service.image && service.imageAlt ? undefined : true}>
                  <IndustryImage
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 900px) 92vw, 58vw"
                    priority={index === active}
                    loading={index === active ? 'eager' : 'lazy'}
                    className={styles.explorerMediaImage}
                  />
                </span>
              ) : null}
              <div className={styles.explorerCardCopy}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function IndustryServiceSection({ content, id }: { content: IndustryPageData; id: string }) {
  return (
    <section className={`${styles.section} ${styles.serviceSection} ${styles.sectionAfterPortfolio} ${styles.sectionAfterExplorer}`} aria-labelledby={`${id}-services-title`}>
      <div className="wrap">
        <div className={styles.sectionHead}>
          <h2 id={`${id}-services-title`}>{content.services.title}</h2>
          <p>{content.services.description}</p>
        </div>
        <ServiceExplorer content={content} />
        <IndustryContactCta buttonLabel="Discuss Your App Idea" className={styles.serviceCtaSpacing} />
      </div>
    </section>
  );
}
