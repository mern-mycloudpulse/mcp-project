'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ContactPopupButton } from '@/components/ContactPopupButton';
import { homePage } from '@/data/homePage';

const { whyHire } = homePage;
const items = whyHire.items;
const ease = [0.22, 1, 0.36, 1] as const;

function WhyHireIcon({ title }: { title: string }) {
  const icons: Record<string, ReactNode> = {
    'Hire Dedicated Developers': (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    'Hire Mobile App Developers': (
      <>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </>
    ),
    'Hire Full Stack Developers': (
      <>
        <path d="m8 9-4 3 4 3" />
        <path d="m16 9 4 3-4 3" />
        <path d="m14 5-4 14" />
      </>
    ),
    'Hire AI & Machine Learning Developers': (
      <>
        <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
        <circle cx="12" cy="12" r="3.2" />
      </>
    ),
    'Hire Cloud & DevOps Engineers': (
      <>
        <path d="M17.5 19a4.5 4.5 0 0 0 .3-9 6 6 0 0 0-11.5-1.6A4 4 0 0 0 6.5 19Z" />
        <path d="M12 12v5M10 15h4" />
      </>
    ),
    'Hire UI/UX & QA Experts': (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {icons[title] ?? icons['Hire Dedicated Developers']}
    </svg>
  );
}

export function WhyHire() {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);

  return (
    <motion.section
      className={`whyhire ${inView ? 'is-in' : ''}`}
      viewport={{ once: false, amount: 0.15 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
    >
      <div className="wrap whyhire-head">
        <motion.h2
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.28, ease }}
        >
          {whyHire.title}
        </motion.h2>
        <motion.p
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.28, delay: 0, ease }}
        >
          {whyHire.lead}
        </motion.p>
      </div>

      <div className="wrap whyhire-grid">
        {items.map((item, i) => (
          <motion.article
            key={item.title}
            className="whyhire-card"
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.22, delay: reduce || !inView ? 0 : 0.02 * i, ease }}
          >
            <div className="whyhire-card-top">
              <span className="whyhire-ico" aria-hidden="true">
                <WhyHireIcon title={item.title} />
              </span>
              <h3>{item.title}</h3>
            </div>
            <p>{item.text}</p>
          </motion.article>
        ))}
      </div>

      <div className="wrap whyhire-foot">
        <motion.div
          className="whyhire-ctas"
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.24, delay: reduce || !inView ? 0 : 0.08, ease }}
        >
          {whyHire.ctas.map((cta) => cta.variant === 'primary' ? (
            <ContactPopupButton key={cta.label} className="btn">
              {cta.label} <CtaArrowIcon />
            </ContactPopupButton>
          ) : (
            <Link key={cta.label} className="whyhire-outline" href={cta.href}>
              {cta.label} <CtaArrowIcon />
            </Link>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
