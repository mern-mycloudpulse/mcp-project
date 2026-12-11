'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { LazyImage } from '@/components/LazyImage';
import styles from './CompanyBadges.module.scss';

type BadgeTone = 'light' | 'dark';

const badges: Array<{ name: string; image: string; href: string; tone: BadgeTone; fill?: boolean }> = [
  // tone: 'light' = white/pale artwork; fill = square seal SVGs with baked-in transparent margin
  { name: 'Clutch', image: '/images/excellence/clutch-badge.png', href: 'https://clutch.co/profile/cloudpulse', tone: 'light' },
  { name: 'DesignRush', image: '/images/excellence/designrush-badge.png', href: 'https://www.designrush.com/agency/profile/cloudpulse', tone: 'light' },
  { name: 'GoodFirms', image: '/images/excellence/goodfirms-badge.png', href: 'https://www.goodfirms.co/company/cloudpulse', tone: 'light' },
  { name: 'Top Developers', image: '/images/excellence/top-developers-badge.png', href: 'https://www.topdevelopers.co/profile/cloud-pulse', tone: 'light' },
  { name: 'Trustpilot', image: '/images/badges/trust_pilot_white.svg', href: 'https://www.trustpilot.com/', tone: 'light' },
  { name: 'Capterra', image: '/images/badges/capterra_top_rated_transparent.svg', href: 'https://www.capterra.com/', tone: 'dark', fill: true },
  { name: 'G2', image: '/images/badges/G2_White.svg', href: 'https://www.g2.com/', tone: 'light', fill: true },
  { name: 'SoftwareWorld', image: '/images/badges/softwareworld_reliability_transparent.svg', href: 'https://www.softwareworld.co/', tone: 'dark', fill: true },
];

const STEP_MS = 2600;
const SLIDE_MS = 700;

function badgeClass(tone: BadgeTone, active = false, fill = false) {
  return [
    styles.badge,
    tone === 'light' ? styles.badgeToneLight : styles.badgeToneDark,
    fill ? styles.badgeFill : '',
    active ? styles.badgeActive : '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function CompanyBadges({ variant = 'section', showControls = false }: { variant?: 'footer' | 'section'; showControls?: boolean }) {
  const footer = variant === 'footer';
  const count = badges.length;
  const [index, setIndex] = useState(count);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (footer || reduced || paused) return;
    const timer = window.setInterval(() => setIndex((current) => Math.min(count * 2, current + 1)), STEP_MS);
    return () => window.clearInterval(timer);
  }, [count, footer, reduced, paused]);

  useEffect(() => {
    if (index >= count && index < count * 2) return;
    const timer = window.setTimeout(() => {
      setAnimate(false);
      setIndex(index + (index < count ? count : -count));
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, count]);

  useEffect(() => {
    if (animate) return;
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  if (footer) {
    const groups = reduced ? [badges] : [badges, badges];
    return (
      <div className="foot-badges" aria-label="Company awards and recognitions">
        <div className="foot-badge-track">
          {groups.map((group, groupIndex) => (
            <div className="foot-badge-group" key={groupIndex} aria-hidden={groupIndex > 0}>
              {group.map((badge) => (
                <a
                  key={`${badge.name}-${groupIndex}`}
                  className={`foot-badge${badge.fill ? ' foot-badge--fill' : ''}`}
                  href={badge.href}
                  target="_blank"
                  rel="noreferrer nofollow"
                  tabIndex={groupIndex > 0 ? -1 : undefined}
                >
                  <LazyImage src={badge.image} alt={groupIndex === 0 ? badge.name : ''} />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const staticBadges = reduced && !showControls;
  const items = staticBadges ? badges : [...badges, ...badges, ...badges];

  function move(direction: -1 | 1) {
    setIndex((current) => {
      if (reduced) return count + (current + direction) % count;
      return Math.max(count - 1, Math.min(count * 2, current + direction));
    });
  }

  return (
    <section
      className={`${styles.section}${showControls ? ` ${styles.withControls}` : ''}`}
      aria-label="Company awards and recognitions"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="wrap">
        <div className={styles.slider}>
          <div
            className={`${styles.track}${animate ? '' : ` ${styles.trackInstant}`}`}
            style={{ '--badge-index': staticBadges ? 0 : index } as CSSProperties}
          >
            {items.map((badge, itemIndex) => {
              const active = staticBadges ? itemIndex === 0 : itemIndex === index;
              const interactive = staticBadges || (itemIndex >= count && itemIndex < count * 2);
              return interactive ? (
                <a
                  key={`${badge.name}-${itemIndex}`}
                  className={badgeClass(badge.tone, active, badge.fill)}
                  href={badge.href}
                  target="_blank"
                  rel="noreferrer nofollow"
                  aria-current={active ? 'true' : undefined}
                  tabIndex={active ? 0 : -1}
                >
                  <span className={styles.hex}>
                    <LazyImage eager={active} src={badge.image} alt={active ? badge.name : ''} />
                  </span>
                </a>
              ) : (
                <div key={`${badge.name}-${itemIndex}`} className={badgeClass(badge.tone, active, badge.fill)} aria-hidden="true">
                  <span className={styles.hex}>
                    <LazyImage src={badge.image} alt="" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        {showControls && (
          <div className={styles.controls}>
            <button type="button" onClick={() => move(-1)} aria-label="Previous company logo">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg>
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next company logo">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
