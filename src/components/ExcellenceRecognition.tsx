'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LazyImage } from '@/components/LazyImage';
import { homePage } from '@/data/homePage';

const { excellence } = homePage;
const badges = excellence.badges;
const stats = excellence.stats;
const ease = [0.22, 1, 0.36, 1] as const;

export function ExcellenceRecognition() {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);

  return (
    <motion.section
      className={`excel ${inView ? 'is-in' : ''}`}
      viewport={{ once: false, amount: 0.15 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
    >
      <motion.div
        className="excel-left"
        initial={false}
        animate={reduce || inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
        transition={{ duration: 0.28, ease }}
      >
        <div className="excel-left-inner">
          <h2>{excellence.leftTitle}</h2>
          <p>{excellence.leftLead}</p>
          <div className="excel-badges">
            {badges.map((badge, i) => (
              <motion.figure
                key={badge.name}
                initial={false}
                animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.45, delay: reduce || !inView ? 0 : 0.1 + i * 0.06, ease }}
              >
                <LazyImage src={badge.image} alt={badge.name} />
              </motion.figure>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="excel-right"
        initial={false}
        animate={reduce || inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
        transition={{ duration: 0.28, delay: 0, ease }}
      >
        <div className="excel-right-inner">
          <h2>
            {excellence.meetLine1}
            <br />
            {excellence.meetLine2}
          </h2>
          <div className="excel-stats">
            {stats.map((stat, i) => (
              <motion.article
                key={stat.label}
                className="excel-stat"
                initial={false}
                animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.45, delay: reduce || !inView ? 0 : 0.12 + i * 0.04, ease }}
              >
                <span className="excel-stat-ico" aria-hidden="true">
                  <LazyImage src={stat.icon} alt="" />
                </span>
                <div className="excel-stat-copy">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
