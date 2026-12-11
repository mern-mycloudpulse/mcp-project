'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { aiAgentDevelopmentPage as content } from '@/data/pulse-ai/aiAgentDevelopmentPage';
import styles from './AiAgentIndustriesSection.module.scss';

const industryIcons: Record<string, ReactNode> = {
  'AI in Healthcare': <><path d="M12 21s-7-4.4-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.6-7 11-7 11Z" /><path d="M8.5 12h2l1-2.5 1.5 5 1-2.5h2" /></>,
  'AI in Logistics': <><path d="M3 6h11v11H3Z" /><path d="M14 10h4l3 3v4h-7ZM6.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17.5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
  'AI in Real Estate': <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /><path d="M16 7V4h3v6" /></>,
  'AI in E-Commerce': <><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 8H7" /><circle cx="10" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></>,
  'AI in Retail': <><path d="M4 9v11h16V9" /><path d="M3 9h18l-2-5H5Z" /><path d="M7 9v2a2 2 0 0 0 4 0V9M11 9v2a2 2 0 0 0 4 0V9M15 9v2a2 2 0 0 0 4 0V9" /><path d="M8 20v-5h4v5" /></>,
  'AI in Education': <><path d="m2 9 10-5 10 5-10 5Z" /><path d="M6 11.5V16c3.5 2.7 8.5 2.7 12 0v-4.5M22 9v6" /></>,
  'AI in Fintech': <><path d="M4 7h16v13H4Z" /><path d="M4 10h16M7 4h10l3 3H4Z" /><path d="M8 15h3M16 14v3M14.5 15.5h3" /></>,
  'AI in Automotive': <><path d="m5 11 1.7-5h10.6l1.7 5" /><path d="M4 11h16a2 2 0 0 1 2 2v4H2v-4a2 2 0 0 1 2-2Z" /><circle cx="6" cy="16" r="1.5" /><circle cx="18" cy="16" r="1.5" /><path d="M4 17v3M20 17v3" /></>,
  'AI in Travel': <><path d="m3 11 18-7-7 18-3-8Z" /><path d="m11 14 4-4" /></>,
  'AI in Insurance': <><path d="M12 3 4.5 6v5.5c0 4.8 3.1 8 7.5 9.5 4.4-1.5 7.5-4.7 7.5-9.5V6Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
  'Marketing and Media': <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m10 9 5 3-5 3Z" /><path d="M7 2v3M17 2v3" /></>,
  'Software Development': <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
  Healthcare: <><path d="M12 21s-7-4.4-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.6-7 11-7 11Z" /><path d="M8.5 12h2l1-2.5 1.5 5 1-2.5h2" /></>,
  Finance: <><path d="M3 9h18L12 4 3 9ZM5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" /></>,
  Education: <><path d="m2 9 10-5 10 5-10 5Z" /><path d="M6 11.5V16c3.5 2.7 8.5 2.7 12 0v-4.5M22 9v6" /></>,
  'E-Commerce': <><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 8H7" /><circle cx="10" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></>,
};

function IndustryIcon({ title }: { title: string }) {
  const icon = industryIcons[title];
  if (!icon) return null;

  return (
    <span className={styles.icon} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {icon}
      </svg>
    </span>
  );
}

type IndustryItem = {
  readonly name: string;
  readonly description: string;
  readonly number?: string;
  readonly icon?: string;
};

type AiAgentIndustriesSectionProps = {
  title?: string;
  description?: string;
  items?: readonly IndustryItem[];
  headingId?: string;
  eyebrow?: string;
  showNumbers?: boolean;
  alignTitleWithIcon?: boolean;
};

export function AiAgentIndustriesSection({
  title = content.industries.title,
  description = content.industries.description,
  items = content.industries.items,
  headingId = 'agent-industries-title',
  eyebrow = 'Industry impact',
  showNumbers = true,
  alignTitleWithIcon = false,
}: AiAgentIndustriesSectionProps = {}) {
  const reduce = useReducedMotion();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className="wrap">
        <motion.header
          className={styles.head}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
          <h2 id={headingId}>{title}</h2>
          {description ? <p>{description}</p> : null}
        </motion.header>

        <div className={styles.grid}>
          {items.map((item, index) => (
            <motion.article
              className={styles.card}
              key={item.name}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: reduce ? 0 : (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={`${styles.topline} ${alignTitleWithIcon ? styles.toplineInline : ''}`}>
                <IndustryIcon title={item.name} />
                {alignTitleWithIcon ? <h3>{item.name}</h3> : null}
                {showNumbers ? (
                  <span className={styles.number}>{item.number ?? String(index + 1).padStart(2, '0')}</span>
                ) : null}
              </div>
              {!alignTitleWithIcon ? <h3>{item.name}</h3> : null}
              <p>{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
