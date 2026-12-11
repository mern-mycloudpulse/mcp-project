'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './AiPulseProcessSection.module.scss';

const processIcons: ReactNode[] = [
  <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="m12 12 7-7M16 5h3v3"/></>,
  <><path d="m12 3 8 4-8 4-8-4 8-4Z"/><path d="m4 12 8 4 8-4M4 17l8 4 8-4"/></>,
  <><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 8h17M8 8v12M11 12h6M11 16h4"/></>,
  <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
  <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
  <><path d="M5 20V10h4v10M10 20V4h4v16M15 20v-7h4v7M3 20h18"/></>,
  <><path d="M8.5 8.5 6 6a3.5 3.5 0 1 0 0 5h12a3.5 3.5 0 1 0 0-5c-1 0-1.9.4-2.5 1.1L8.5 15.5A3.5 3.5 0 1 1 6 9.5h12a3.5 3.5 0 1 1-2.5 5.9Z"/></>,
];

export type AiPulseProcessItem = {
  title: string;
  description: string;
};

export type AiPulseProcessSectionProps = {
  title: string;
  items: readonly AiPulseProcessItem[];
  eyebrow?: string;
  description?: string;
  headingId?: string;
};

export function AiPulseProcessSection({
  title,
  items,
  eyebrow,
  description,
  headingId = 'ai-pulse-process-title',
}: AiPulseProcessSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className="wrap">
        <motion.div
          className={styles.head}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow ? <span className={styles.badge}>{eyebrow}</span> : null}
          <h2 id={headingId}>{title}</h2>
          {description ? <p>{description}</p> : null}
        </motion.div>

        <ol className={styles.grid}>
          {items.map((item, index) => (
            <motion.li
              className={styles.card}
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: reduce ? 0 : (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.icon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {processIcons[index % processIcons.length]}
                </svg>
              </span>
              <div className={styles.copy}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
