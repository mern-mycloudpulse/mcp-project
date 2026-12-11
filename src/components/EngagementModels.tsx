'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { homePage } from '@/data/homePage';

const { engagement } = homePage;
const models = engagement.models;
const ease = [0.22, 1, 0.36, 1] as const;

function EngageIcon({ title }: { title: string }) {
  const icons: Record<string, ReactNode> = {
    'Managed Team': (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    'Staff Augmentation': (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M19 8v6M22 11h-6" />
      </>
    ),
    'Fixed Cost': (
      <>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M6 12h.01M18 12h.01" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {icons[title] ?? icons['Managed Team']}
    </svg>
  );
}

export function EngagementModels() {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);

  return (
    <motion.section
      className={`engage ${inView ? 'is-in' : ''}`}
      viewport={{ once: false, amount: 0.12 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
    >
      <div className="wrap engage-head">
        <motion.h2
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.28, ease }}
        >
          {engagement.title}
        </motion.h2>
        <motion.p
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.28, delay: 0, ease }}
        >
          {engagement.lead}
        </motion.p>
      </div>

      <div className="wrap engage-grid">
        {models.map((model, i) => (
          <motion.article
            key={model.title}
            className="engage-card"
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.24, delay: reduce || !inView ? 0 : 0.03 * i, ease }}
          >
            <div className="engage-top">
              <span className="engage-ico" aria-hidden="true">
                <EngageIcon title={model.title} />
              </span>
              <span className="engage-badge">{model.badge}</span>
              <h3>{model.title}</h3>
              <p>{model.text}</p>
            </div>
            <ul>
              {model.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link className="engage-cta" href={engagement.ctaHref}>
              {engagement.ctaLabel} <CtaArrowIcon />
            </Link>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
