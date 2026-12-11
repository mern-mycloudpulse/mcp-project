'use client';

import { IndustryImage } from './IndustryImage';
import { useState, useSyncExternalStore } from 'react';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import { IndustryContactCta } from './IndustryContactCta';
import sectionStyles from './IndustryExperiencePage.module.scss';
import styles from './IndustryAiFeaturesSection.module.scss';

type Props = {
  id: string;
  features: IndustryPageData['customer'];
  compact?: boolean;
};

const mobileQuery = '(max-width: 960px)';

function subscribeToMobile(onChange: () => void) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function getMobileSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

function getServerMobileSnapshot() {
  return false;
}

export function IndustryAiFeaturesSection({ id, features, compact = false }: Props) {
  const columnSize = Math.ceil(features.items.length / 2);
  const [openCards, setOpenCards] = useState([0, columnSize]);
  const [mobileOpenCard, setMobileOpenCard] = useState(0);
  const isMobile = useSyncExternalStore(subscribeToMobile, getMobileSnapshot, getServerMobileSnapshot);
  const prefix = `${id}-ai-feature`;

  function column(side: number) {
    return (
      <div className={styles.column}>
        {features.items.slice(side * columnSize, (side + 1) * columnSize).map((item, offset) => {
          const index = side * columnSize + offset;
          const open = isMobile ? mobileOpenCard === index : openCards[side] === index;
          return (
            <article key={item.title} className={`${styles.card}${open ? ` ${styles.open}` : ''}`}>
              <h3>
                <button
                  type="button"
                  id={`${prefix}-${index}`}
                  aria-expanded={open}
                  aria-controls={`${prefix}-${index}-description`}
                  onClick={() => {
                    if (isMobile) setMobileOpenCard(index);
                    else setOpenCards((current) => current.map((value, columnIndex) => columnIndex === side ? index : value));
                  }}
                >
                  <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                  <span>{item.title}</span>
                  <span className={styles.toggle} aria-hidden="true">{open ? '−' : '+'}</span>
                </button>
              </h3>
              <div id={`${prefix}-${index}-description`} role="region" aria-labelledby={`${prefix}-${index}`} hidden={!open}>
                <p>{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <section
      className={`${sectionStyles.customerSection}${compact ? ` ${sectionStyles.customerCompact}` : ''} ${sectionStyles.datingAiSection}`}
      aria-labelledby={`${id}-customer-title`}
    >
      <div className={`wrap ${sectionStyles.datingAiHeader}`}>
        <h2 id={`${id}-customer-title`}>{features.title}</h2>
        <p>{features.description}</p>
      </div>
      <div className={styles.layout}>
        {column(0)}
        <div className={styles.media}>
          <IndustryImage src={features.image} alt={features.imageAlt ?? ''} fill sizes="(max-width: 960px) 92vw, 34vw" loading="lazy" />
        </div>
        {column(1)}
      </div>
      <div className={sectionStyles.datingAiFooter}>
        <IndustryContactCta buttonLabel={features.cta ?? 'Integrate AI Into Your App'} />
      </div>
    </section>
  );
}
