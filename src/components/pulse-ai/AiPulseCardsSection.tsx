'use client';

import { AiLifecycleCardIcon } from '@/components/pulse-ai/AiLifecycleCardIcon';
import styles from './AiPulseCardsSection.module.scss';

export type AiPulseCardItem = {
  title: string;
  description?: string;
};

export type AiPulseCardsSectionProps = {
  title: string;
  items: readonly AiPulseCardItem[];
  eyebrow?: string;
  description?: string;
  headingId?: string;
  maxItems?: number;
};

export function AiPulseCardsSection({
  title,
  items,
  eyebrow,
  description,
  headingId = 'ai-pulse-cards-title',
  maxItems = 6,
}: AiPulseCardsSectionProps) {
  const cards = items.slice(0, maxItems);

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className="wrap">
        <div className={styles.head}>
          {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
          <h2 id={headingId}>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>

        <div className={styles.grid}>
          {cards.map((item, index) => (
            <article className={styles.card} key={item.title}>
              <div className={styles.topline}>
                <AiLifecycleCardIcon title={item.title} className={styles.icon} />
                <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3>{item.title}</h3>
              {item.description ? <p>{item.description}</p> : null}
            </article>
          ))}
        </div>

        <div className={styles.accordion} role="list">
          {cards.map((item, index) => (
            <details key={item.title} name={headingId} open={index === 0} role="listitem">
              <summary>
                <AiLifecycleCardIcon title={item.title} className={styles.icon} />
                <h3>{item.title}</h3>
                <span aria-hidden="true">+</span>
              </summary>
              {item.description ? <p>{item.description}</p> : null}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
