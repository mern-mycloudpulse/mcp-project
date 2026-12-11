'use client';

import type { CSSProperties, ReactNode } from 'react';
import styles from './AiPulseCtaSection.module.scss';

export type AiPulseCtaSectionProps = {
  title: ReactNode;
  paragraphs: readonly string[];
  cta: string;
  eyebrow?: string;
  headingId?: string;
  href?: string;
  backgroundImage?: string;
};

export function AiPulseCtaSection({
  title,
  paragraphs,
  cta,
  eyebrow = 'Ready for what’s next?',
  headingId = 'ai-pulse-cta-title',
  href = '#contact',
  backgroundImage,
}: AiPulseCtaSectionProps) {
  const style = backgroundImage
    ? ({ '--ai-pulse-cta-image': `url('${backgroundImage}')` } as CSSProperties)
    : undefined;

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className="wrap">
        <div className={styles.inner} style={style}>
          <div className={styles.copy}>
            {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
            <h2 id={headingId}>{title}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a className={styles.button} href={href}>
              {cta} <span aria-hidden="true">&#8594;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaAccent({ children }: { children: ReactNode }) {
  return <span className={styles.accent}>{children}</span>;
}
