'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { caseStudies, type CaseStudy } from '@/data/caseStudies';
import { homePage } from '@/data/homePage';
import { LazyImage } from '@/components/LazyImage';
import '@/styles/work-slider.scss';

const defaultSlides = caseStudies.filter((s) => s.featured);
const { solutions } = homePage;
const ease = [0.22, 1, 0.36, 1] as const;

function slot(i: number, index: number, n: number) {
  const d = (i - index + n) % n;
  if (d === 0) return 'is-center';
  if (n === 2) return index === 0 ? 'is-right' : 'is-left';
  if (d === 1) return 'is-right';
  if (d === n - 1) return 'is-left';
  return 'is-back';
}

export function VideoSlider({
  id,
  title = solutions.title,
  items,
}: { id?: string; title?: ReactNode; items?: CaseStudy[] } = {}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const slides = items?.length ? items : defaultSlides;
  const n = slides.length;

  const go = (next: number) => setIndex((next + n) % n);

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % n), 6500);
    return () => window.clearInterval(id);
  }, [n, inView]);

  useEffect(() => {
    const active = tabRefs.current[index];
    const scroller = tabsRef.current;
    if (!active || !scroller) return;
    const left = active.offsetLeft - scroller.clientWidth / 2 + active.offsetWidth / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
  }, [index, reduce]);

  return (
    <motion.section
      id={id}
      className={`fan ${inView ? 'is-in' : ''}`}
      viewport={{ once: false, amount: 0.15 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
    >
      <div className="wrap fan-head">
        <motion.h2
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease }}
        >
          {title}
        </motion.h2>
        <motion.p
          className="fan-lead"
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.26, delay: 0, ease }}
        >
          {solutions.lead}
        </motion.p>
      </div>

      <motion.div
        className="fan-tabs-wrap"
        initial={false}
        animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.24, delay: 0, ease }}
      >
        <div className="fan-tabs" ref={tabsRef}>
          <button type="button" className="fan-arrow" aria-label="Previous" onClick={() => go(index - 1)}>
            ‹
          </button>
          {slides.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              className={`fan-tab ${i === index ? 'on' : ''}`}
              onClick={() => go(i)}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
            >
              {item.tab}
            </button>
          ))}
          <button type="button" className="fan-arrow" aria-label="Next" onClick={() => go(index + 1)}>
            ›
          </button>
        </div>
      </motion.div>

      <motion.div
        className="fan-stage"
        initial={false}
        animate={reduce || inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.28, delay: 0, ease }}
      >
        {slides.map((item, i) => (
          <article key={item.slug} className={`fan-card ${slot(i, index, n)}`} style={{ background: item.tint }}>
            <div className="fan-copy">
              <div className="fan-top">
                {item.logo ? <LazyImage src={item.logo} alt="" /> : null}
                <div className="fan-title-wrap">
                  <span className="fan-industry">{item.industry}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
              <p>{item.summary}</p>
              <div className="fan-kpis">
                {item.metrics.map((m) => (
                  <div key={m.label}>
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="fan-shot">
              <LazyImage src={item.image} alt={item.title} />
            </div>
          </article>
        ))}
      </motion.div>

      <div className="fan-foot">
        <Link className="fan-all" href={solutions.viewAllHref}>
          {solutions.viewAllLabel} <CtaArrowIcon />
        </Link>
      </div>
    </motion.section>
  );
}
