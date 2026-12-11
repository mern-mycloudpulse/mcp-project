'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { homePage } from '@/data/homePage';

const { transform } = homePage;
const items = transform.items;

const ease = [0.22, 1, 0.36, 1] as const;

function Icon({ id }: { id: string }) {
  if (id === 'product') {
    return (
      <svg viewBox="0 0 32 32" fill="none">
        <rect className="xf-layer l1" x="7" y="7" width="18" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
        <rect className="xf-layer l2" x="7" y="13.5" width="18" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
        <rect className="xf-layer l3" x="7" y="20" width="18" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === 'ai') {
    return (
      <svg viewBox="0 0 32 32" fill="none">
        <rect x="7" y="7" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
        <rect className="xf-cell" x="18" y="7" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
        <rect className="xf-cell d" x="7" y="18" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="18" y="18" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === 'cloud') {
    return (
      <svg viewBox="0 0 32 32" fill="none">
        <path d="M10 20h12a4 4 0 0 0 0-8 6 6 0 0 0-11.4-1.6A4.5 4.5 0 0 0 10 20Z" stroke="currentColor" strokeWidth="1.5" />
        <rect className="xf-lock" x="13.5" y="16" width="5" height="5" rx="0.8" stroke="currentColor" strokeWidth="1.4" />
        <path className="xf-lock" d="M14.6 16v-1.4a1.4 1.4 0 0 1 2.8 0V16" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="2" fill="#2563eb" />
      <path className="xf-needle" d="M16 16 L16 7" stroke="#2563eb" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Transform() {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);

  return (
    <motion.section
      className={`xform ${inView ? 'is-in' : ''}`}
      viewport={{ once: false, amount: 0.15 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
    >
      <div className="wrap xform-head">
        <motion.h2
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.28, ease }}
        >
          {transform.titleLine1}
          <br />
          {transform.titleLine2}
        </motion.h2>
      </div>

      <div className="xform-grid">
        {items.map((item, index) => (
          <motion.article
            key={item.id}
            className={`xform-card xform-${item.id}`}
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.24, delay: reduce || !inView ? 0 : 0.03 * index, ease }}
          >
            <div className="xform-card-main">
              <motion.span
                className="xform-ico"
                aria-hidden="true"
                initial={false}
                animate={reduce || inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.72 }}
                transition={{ duration: 0.22, delay: reduce || !inView ? 0 : 0.03 + index * 0.03, ease }}
              >
                <Icon id={item.id} />
              </motion.span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
            <Link className="xform-btn" href={item.href}>
              {item.cta}
            </Link>
          </motion.article>
        ))}
      </div>

      <div className="wrap xform-foot">
        <motion.div
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.24, delay: reduce || !inView ? 0 : 0.08, ease }}
        >
          <Link className="xform-all" href={transform.viewAllHref}>
            {transform.viewAllLabel} <CtaArrowIcon />
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
