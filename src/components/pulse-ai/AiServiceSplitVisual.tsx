'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './AiLifecycleServicePage.module.scss';

type AiServiceSplitVisualProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function AiServiceSplitVisual({ src, alt, width, height }: AiServiceSplitVisualProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.figure
      className={styles.businessVisual}
      initial={reduceMotion ? false : { opacity: 0, x: 25 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 42vw, 520px"
        unoptimized
        loading="lazy"
        decoding="async"
      />
    </motion.figure>
  );
}
