'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LazyImage } from '@/components/LazyImage';
import { homePage } from '@/data/homePage';

const { hireDevelopers } = homePage;
const tech = hireDevelopers.tech;
const ease = [0.22, 1, 0.36, 1] as const;

export function HireDevelopers() {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);

  return (
    <motion.section
      className={`hiredev ${inView ? 'is-in' : ''}`}
      viewport={{ once: false, amount: 0.12 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
    >
      <div className="wrap hiredev-head">
        <motion.h2
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.28, ease }}
        >
          {hireDevelopers.title}
        </motion.h2>
        <motion.p
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.28, delay: 0, ease }}
        >
          {hireDevelopers.lead}
        </motion.p>
      </div>

      <div className="wrap hiredev-grid">
        {tech.map((item, i) => (
          <motion.article
            key={item.name}
            className="hiredev-card"
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, delay: reduce || !inView ? 0 : 0.03 * i, ease }}
          >
            <span className="hiredev-ico" aria-hidden="true">
              <LazyImage src={item.icon} alt="" />
            </span>
            <h3>{item.name}</h3>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
