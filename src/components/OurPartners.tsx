'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LazyImage } from '@/components/LazyImage';
import { homePage } from '@/data/homePage';
import '@/styles/our-partners.scss';

const { partners } = homePage;
const ease = [0.22, 1, 0.36, 1] as const;

export function OurPartners() {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);

  return (
    <motion.section
      className={`partners ${inView ? 'is-in' : ''}`}
      viewport={{ once: false, amount: 0.2 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
    >
      <div className="wrap partners-layout">
        <motion.div
          className="partners-copy"
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.28, ease }}
        >
          <h2>{partners.title}</h2>
          <p>{partners.lead}</p>
        </motion.div>

        <div className="partners-grid">
          {partners.items.map((partner, i) => (
            <motion.article
              key={partner.name}
              className={`partners-card${partner.tone === 'light' ? ' is-light' : ''}`}
              initial={false}
              animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.22, delay: reduce || !inView ? 0 : 0.03 * i, ease }}
            >
              <LazyImage src={partner.image} alt={partner.name} />
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
