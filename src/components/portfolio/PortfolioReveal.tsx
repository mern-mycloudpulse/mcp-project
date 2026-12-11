'use client';

import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const portfolioEase = [0.22, 1, 0.36, 1] as const;

export function PortfolioReveal({
  children,
  className = '',
  delay = 0,
  y = 26,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.65, delay: reduce ? 0 : delay, ease: portfolioEase }}
    >
      {children}
    </motion.div>
  );
}
