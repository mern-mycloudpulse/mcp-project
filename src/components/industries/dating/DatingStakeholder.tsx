'use client';

import Image from 'next/image';
import { useState, type KeyboardEvent } from 'react';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import styles from './DatingStakeholder.module.scss';

const places: Record<string, string> = {
  'user-panel': 'For users',
  'admin-panel': 'For the team',
  'moderator-panel': 'For safety',
};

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

export function DatingStakeholder({ content }: { content: IndustryPageData }) {
  const [active, setActive] = useState(0);
  const panel = content.stakeholders.panels[active];
  const prefix = `${content.slug}-panel`;

  return (
    <div className={styles.board}>
      <div className={styles.roles} role="tablist" aria-label={`${content.menuLabel} platform applications`}>
        {content.stakeholders.panels.map((item, index) => (
          <button
            key={item.id}
            id={`${prefix}-${index}`}
            className={styles.role}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${prefix}-view`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => moveTab(event, index, content.stakeholders.panels.length, setActive, prefix)}
          >
            <span className={styles.place}>{places[item.id] ?? item.label}</span>
            <span className={styles.roleName}>{item.label}</span>
          </button>
        ))}
      </div>
      <div id={`${prefix}-view`} role="tabpanel" aria-labelledby={`${prefix}-${active}`} className={styles.stage} key={panel.id}>
        <div className={styles.photo}>
          <Image src={panel.image ?? content.hero.image} alt={panel.imageAlt ?? content.hero.imageAlt} fill sizes="(max-width: 860px) 100vw, 34vw" unoptimized loading="lazy" style={{ objectFit: 'cover' }} />
        </div>
        <div className={styles.slip}>
          <span className={styles.place}>{places[panel.id] ?? panel.label}</span>
          <h3>{panel.label}</h3>
          <p>{panel.intro}</p>
          <ul className={styles.list}>
            {panel.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
