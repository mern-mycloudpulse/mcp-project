'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { LazyImage } from '@/components/LazyImage';
import { caseStudies } from '@/data/caseStudies';

const outcomeSlides = [
  {
    slug: 'circo',
    metricLabels: ['Faster app performance', 'Higher user engagement'],
  },
  {
    slug: 'boomflix',
    metricLabels: ['Faster video streaming', 'Higher viewer engagement'],
  },
  {
    slug: 'tovride',
    metricLabels: ['Faster ride booking', 'Better rider-driver connectivity'],
  },
  {
    slug: 'parthremedies',
    metricLabels: ['Simpler product access', 'Smoother digital ordering'],
  },
];

const outcomes = outcomeSlides.flatMap(({ slug, metricLabels }) => {
  const item = caseStudies.find((study) => study.slug === slug);
  if (!item) return [];

  return [{
    id: item.slug,
    tab: item.tab,
    title: item.title,
    summary: item.summary,
    image: item.image,
    tint: item.tint,
    metrics: item.metrics.map((metric, metricIndex) => ({
      ...metric,
      label: metricLabels[metricIndex] ?? metric.label,
    })),
  }];
});

const ease = [0.22, 1, 0.36, 1] as const;

function slot(itemIndex: number, activeIndex: number, count: number) {
  const distance = (itemIndex - activeIndex + count) % count;
  if (distance === 0) return 'is-center';
  if (distance === 1) return 'is-right';
  if (distance === count - 1) return 'is-left';
  return 'is-back';
}

export function UiUxOutcomes() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = outcomes.length;

  const go = (next: number) => setIndex((next + count) % count);

  useEffect(() => {
    if (!inView || reduce) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), 6500);
    return () => window.clearInterval(timer);
  }, [count, inView, reduce]);

  useEffect(() => {
    const active = tabRefs.current[index];
    const tabs = tabsRef.current;
    if (!active || !tabs) return;
    const left = active.offsetLeft - tabs.clientWidth / 2 + active.offsetWidth / 2;
    tabs.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
  }, [index, reduce]);

  return (
    <motion.section
      className={`fan uux-outcomes${inView ? ' is-in' : ''}`}
      viewport={{ once: false, amount: 0.15 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
      aria-roledescription="carousel"
      aria-label="UI and UX design outcomes"
    >
      <div className="wrap fan-head">
        <p className="uux-eyebrow">Designed for real outcomes</p>
        <motion.h2
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.65, ease }}
        >
          Experience patterns shaped around each product domain.
        </motion.h2>
        <motion.p
          className="fan-lead"
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.6, delay: reduce ? 0 : 0.08, ease }}
        >
          Explore how research, interface design, and reusable systems adapt to the expectations of different users and industries.
        </motion.p>
      </div>

      <motion.div
        className="fan-tabs-wrap"
        initial={false}
        animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.55, delay: reduce ? 0 : 0.12, ease }}
      >
        <div className="fan-tabs" ref={tabsRef}>
          <button type="button" className="fan-arrow" aria-label="Previous outcome" onClick={() => go(index - 1)}>‹</button>
          {outcomes.map((item, itemIndex) => (
            <button
              type="button"
              className={`fan-tab${itemIndex === index ? ' on' : ''}`}
              aria-pressed={itemIndex === index}
              key={item.id}
              onClick={() => go(itemIndex)}
              ref={(element) => { tabRefs.current[itemIndex] = element; }}
            >
              {item.tab}
            </button>
          ))}
          <button type="button" className="fan-arrow" aria-label="Next outcome" onClick={() => go(index + 1)}>›</button>
        </div>
      </motion.div>

      <motion.div
        className="fan-stage"
        initial={false}
        animate={reduce || inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.7, delay: reduce ? 0 : 0.16, ease }}
      >
        {outcomes.map((item, itemIndex) => (
          <article
            className={`fan-card ${slot(itemIndex, index, count)}`}
            style={{ background: item.tint }}
            aria-hidden={itemIndex !== index}
            key={item.id}
          >
            <div className="fan-top">
              <span className="uux-outcome-mark">{String(itemIndex + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
            </div>
            <p>{item.summary}</p>
            <div className="fan-kpis">
              {item.metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
            <div className="fan-shot"><LazyImage src={item.image} alt={`${item.title} interface`} /></div>
          </article>
        ))}
      </motion.div>

      <div className="fan-foot">
        <Link className="fan-all" href="/portfolio">Explore our portfolio <CtaArrowIcon /></Link>
      </div>
    </motion.section>
  );
}
