'use client';

import { motion, useReducedMotion } from 'framer-motion';
import styles from './AiPulseWhySection.module.scss';

export type AiPulseWhyItem = {
  title: string;
  description?: string;
};

export type AiPulseWhySectionProps = {
  title: string;
  items: readonly AiPulseWhyItem[];
  eyebrow?: string;
  description?: string;
  headingId?: string;
};

export function AiPulseWhySection({
  title,
  items,
  eyebrow,
  description,
  headingId = 'ai-pulse-why-title',
}: AiPulseWhySectionProps) {
  const reduce = useReducedMotion();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className="wrap">
        <motion.div
          className={styles.head}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow ? <span className={styles.badge}>{eyebrow}</span> : null}
          <h2 id={headingId}>{title}</h2>
          {description ? <p>{description}</p> : null}
        </motion.div>

        <div className={styles.grid}>
          {items.map((item, index) => (
            <motion.article
              className={styles.card}
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: reduce ? 0 : (index % 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.mark} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div className={styles.copy}>
                <h3>{item.title}</h3>
                {item.description ? <p>{item.description}</p> : null}
              </div>
            </motion.article>
          ))}
        </div>

        <div className={styles.accordion} role="list">
          {items.map((item, index) => (
            <details key={item.title} name={headingId} open={index === 0} role="listitem">
              <summary>
                <span className={styles.mark} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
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
