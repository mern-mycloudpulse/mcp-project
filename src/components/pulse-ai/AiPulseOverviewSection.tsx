'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './AiPulseOverviewSection.module.scss';

export type AiPulseOverviewVisual = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type AiPulseOverviewSectionProps = {
  title: string;
  paragraphs: readonly string[];
  visual: AiPulseOverviewVisual;
  eyebrow?: string;
  headingId?: string;
};

export function AiPulseOverviewSection({
  title,
  paragraphs,
  visual,
  eyebrow,
  headingId = 'ai-pulse-overview-title',
}: AiPulseOverviewSectionProps) {
  const reduce = useReducedMotion();
  const copy = paragraphs.filter(Boolean).slice(0, 2);
  const width = visual.width ?? 1600;
  const height = visual.height ?? 900;

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={`wrap ${styles.grid}`}>
        <motion.div
          className={styles.copy}
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
          <h2 id={headingId}>{title}</h2>
          {copy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </motion.div>

        <motion.figure
          className={styles.media}
          initial={reduce ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.62, delay: reduce ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.frame}>
            <Image
              src={visual.src}
              alt={visual.alt}
              width={width}
              height={height}
              sizes="(max-width: 900px) 92vw, 50vw"
              unoptimized
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
