'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import type { IndustryStackGroup } from '@/data/industries/industryPageTypes';
import { technologyWebpLogos } from '@/data/technologyWebpLogos';
import styles from './IndustryTechStack.module.scss';

// SVG stack artwork bundled with industry pages (kept as primary for these names).
const logos: Record<string, string> = {
  flutter: 'flutter', react: 'react', 'react native': 'react', swift: 'swift',
  kotlin: 'kotlin', mysql: 'mysql', postgresql: 'postgresql', mongodb: 'mongodb',
  aws: 'aws', 'amazon web services': 'aws', 'amazon web services (aws)': 'aws',
  'google cloud': 'googlecloud', 'google cloud platform': 'googlecloud',
  'google cloud platform (gcp)': 'googlecloud', azure: 'azure', 'microsoft azure': 'azure',
  docker: 'docker', python: 'python', java: 'java', 'node.js': 'nodejs',
  'next.js': 'nextjs', '.net': 'dotnet',
};

// WebP logos under /images/technology-logos (existing + Technology-Stack-Logos-WebP import).
const additionalLogos = technologyWebpLogos;

function TechnologyTile({ item, namesOnly = false }: { item: IndustryStackGroup['items'][number]; namesOnly?: boolean }) {
  const [failed, setFailed] = useState(false);
  const bundledLogo = logos[item.name.trim().toLowerCase()];
  const additionalLogo = additionalLogos[item.name.trim().toLowerCase()];
  const source = namesOnly
    ? undefined
    : item.logo
      || (additionalLogo ? `/images/technology-logos/${additionalLogo}` : undefined)
      || (bundledLogo ? `/images/industries/food-delivery/stack/${bundledLogo}.svg` : undefined);

  return (
    <li className={styles.tile}>
      <div className={styles.hexagon}>
        <div className={`${styles.face}${namesOnly ? ` ${styles.faceNamesOnly}` : ''}`}>
          {source && !failed ? (
            // A failed image falls back to the technology name.
            <img src={source} alt="" width={48} height={48} loading="lazy" onError={() => setFailed(true)} />
          ) : null}
          <span>{item.name}</span>
        </div>
      </div>
    </li>
  );
}

export function IndustryTechStack({ groups, namesOnly = false }: { groups: IndustryStackGroup[]; namesOnly?: boolean }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabList = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState({ left: false, right: false });
  const selected = groups[active] ?? groups[0];

  useEffect(() => {
    const list = tabList.current;
    if (!list) return;
    const update = () => setScrollable({
      left: list.scrollLeft > 1,
      right: list.scrollLeft + list.clientWidth < list.scrollWidth - 1,
    });
    const observer = new ResizeObserver(update);
    observer.observe(list);
    Array.from(list.children).forEach((child) => observer.observe(child));
    list.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); list.removeEventListener('scroll', update); };
  }, [groups]);

  function scrollTabs(direction: number) {
    const list = tabList.current;
    if (!list) return;
    list.scrollBy({ left: direction * list.clientWidth * .7,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  function revealTab(index: number) {
    const list = tabList.current;
    const tab = tabs.current[index];
    if (!list || !tab) return;
    const bounds = list.getBoundingClientRect();
    const target = tab.getBoundingClientRect();
    if (target.left < bounds.left) list.scrollBy({ left: target.left - bounds.left - 6 });
    else if (target.right > bounds.right) list.scrollBy({ left: target.right - bounds.right + 6 });
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % groups.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + groups.length) % groups.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = groups.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus({ preventScroll: true });
    revealTab(next);
  }

  if (!selected) return null;

  return (
    <div className={styles.stack}>
      <div className={styles.tabBar}>
        <button className={styles.scrollButton} type="button" aria-label="Scroll technology categories left"
          aria-controls={`${id}-tabs`} disabled={!scrollable.left} onClick={() => scrollTabs(-1)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg>
        </button>
      <div className={styles.tabViewport} data-shadow-left={scrollable.left} data-shadow-right={scrollable.right}>
      <div ref={tabList} id={`${id}-tabs`} className={styles.tabs} role="tablist" aria-label="Technology categories">
        {groups.map((group, index) => (
          <button key={group.label} ref={(node) => { tabs.current[index] = node; }}
            id={`${id}-tab-${index}`} type="button" role="tab"
            aria-selected={active === index} aria-controls={`${id}-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => { setActive(index); revealTab(index); }} onKeyDown={(event) => onKeyDown(event, index)}>
            {group.label}
          </button>
        ))}
      </div>
      </div>
        <button className={styles.scrollButton} type="button" aria-label="Scroll technology categories right"
          aria-controls={`${id}-tabs`} disabled={!scrollable.right} onClick={() => scrollTabs(1)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg>
        </button>
      </div>
      {groups.map((group, index) => (
        <div key={group.label} id={`${id}-panel-${index}`} role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`} hidden={active !== index}
          tabIndex={0} className={styles.panel}>
          <ul className={styles.grid}>
            {group.items.map((item) => (
              <TechnologyTile key={`${item.name}-${item.logo ?? ''}`} item={item} namesOnly={namesOnly} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
