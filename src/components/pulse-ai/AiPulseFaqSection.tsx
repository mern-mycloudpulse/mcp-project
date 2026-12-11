'use client';

import styles from './AiPulseFaqSection.module.scss';

export type AiPulseFaqItem = {
  question: string;
  answer: string;
};

export type AiPulseFaqSectionProps = {
  items: readonly AiPulseFaqItem[];
  title?: string;
  headingId?: string;
};

export function AiPulseFaqSection({
  items,
  title = 'Frequently Asked Questions',
  headingId = 'ai-pulse-faq-title',
}: AiPulseFaqSectionProps) {
  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.head}>
          <h2 id={headingId}>{title}</h2>
        </div>
        <div className={styles.list}>
          {items.map((item) => (
            <details key={item.question} name={headingId}>
              <summary>
                <h3>{item.question}</h3>
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
