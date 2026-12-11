'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { clients } from '@/data/homePage';

const ease = [0.22, 1, 0.36, 1] as const;

export function ClientLogosMarquee({
  entranceDelay = 0,
  logos = clients,
  /** Keep 0 on service/hero pages so logos do not compete with LCP. */
  eagerCount = 0,
}: {
  entranceDelay?: number;
  logos?: ReadonlyArray<{ name: string; image: string; tone: 'light' | 'dark' }>;
  eagerCount?: number;
} = {}) {
  const reduce = useReducedMotion();
  const trackLogos = [...logos, ...logos];

  return (
    <motion.div
      className="marquee"
      aria-label="Client logos"
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: reduce ? 0 : entranceDelay, ease }}
    >
      <div className="track">
        {trackLogos.map((client, index) => {
          const tone = client.tone === 'light' ? 'light' : 'dark';
          return (
            <span
              className={`track-item track-item--${tone}`}
              key={`${client.name}-${index}`}
              aria-hidden={index >= logos.length}
            >
              <Image
                src={client.image}
                alt={index < logos.length ? client.name : ''}
                width={180}
                height={56}
                unoptimized
                loading={index < eagerCount ? 'eager' : 'lazy'}
              />
            </span>
          );
        })}
      </div>
    </motion.div>
  );
}
