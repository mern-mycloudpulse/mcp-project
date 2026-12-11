'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { aiConsultingPage } from '@/data/pulse-ai/aiConsultingPage';
import styles from '@/components/AiDevelopmentPage.module.scss';

const { solutions } = aiConsultingPage;

export function AiSolutionsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const maxIndex = Math.max(0, solutions.studies.length - visibleCount);

  useEffect(() => {
    const tabletQuery = window.matchMedia('(max-width: 1024px)');
    const mobileQuery = window.matchMedia('(max-width: 680px)');
    const update = () => setVisibleCount(mobileQuery.matches ? 1 : tabletQuery.matches ? 2 : 3);
    update();
    tabletQuery.addEventListener('change', update);
    mobileQuery.addEventListener('change', update);
    return () => {
      tabletQuery.removeEventListener('change', update);
      mobileQuery.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    trackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  }, [visibleCount]);

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(next, maxIndex));
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setActiveIndex(clamped);
    track.scrollTo({ left: clamped * (card.offsetWidth + gap), behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const onScroll = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    setActiveIndex(Math.min(maxIndex, Math.round(track.scrollLeft / (card.offsetWidth + gap))));
  };

  return <section className={`${styles.section} ${styles.solutions}`} aria-labelledby="ai-solutions-title" aria-roledescription="carousel">
    <div className="wrap">
      <div className={`${styles.sectionHead} ${styles.solutionsHead}`}>
        <div><h2 id="ai-solutions-title">{solutions.title}</h2><p>{solutions.description}</p></div>
        <Link className="btn" href="/portfolio">{solutions.cta} <CtaArrowIcon /></Link>
      </div>
      <div className={styles.carouselControls}>
        <button type="button" aria-label="Previous solution" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0}>‹</button>
        <div className={styles.carouselDots} aria-label="Solution pages">
          {Array.from({ length: maxIndex + 1 }, (_, index) => <button
            key={index}
            type="button"
            aria-label={`Show solution ${index + 1}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => goTo(index)}
          />)}
        </div>
        <button type="button" aria-label="Next solution" onClick={() => goTo(activeIndex + 1)} disabled={activeIndex === maxIndex}>›</button>
      </div>
      <div
        className={styles.studies}
        ref={trackRef}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Case studies"
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === 'ArrowRight') { event.preventDefault(); goTo(activeIndex + 1); }
          if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(activeIndex - 1); }
        }}
      >
        {solutions.studies.map((study, index) => {
          const eager = index < 3;
          return (
            <motion.article
              className={styles.study}
              key={study.name}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${solutions.studies.length}: ${study.name}`}
              initial={reduce ? false : { y: 20 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15, margin: '120px 0px' }}
              transition={{ duration: 0.45, delay: reduce ? 0 : Math.min(index, 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.studyMedia}>
                <Image
                  src={study.image}
                  alt={study.name}
                  width={720}
                  height={600}
                  sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized
                  priority={eager}
                  loading={eager ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
              <div className={styles.studyContent}>
                <h3>{study.name}</h3>
                <p className={styles.studyDescription}>{study.description}</p>
                <div className={styles.studyImpact}><h4>Our Impact</h4>
                  <div className={styles.impactGrid}>{study.impact.map((impact) => <div key={impact.value}><strong>{impact.value}</strong><span>{impact.label}</span></div>)}</div>
                </div>
                <Link className={styles.studyLink} href={study.href}>View Case Study <CtaArrowIcon /></Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  </section>;
}
