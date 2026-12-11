'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { aiConsultingPage } from '@/data/pulse-ai/aiConsultingPage';
import styles from '@/components/AiDevelopmentPage.module.scss';

function BenefitIcon({ index }: { index: number }) {
  const icons = [
    <><path d="M4 14a8 8 0 1 1 16 0" /><path d="m12 14 4-4M6.5 18.5h11" /><circle cx="12" cy="14" r="1.5" /></>,
    <><path d="M8 3H3v5M16 21h5v-5M3 8l6-6M21 16l-6 6M16 3h5v5M8 21H3v-5M21 8l-6-6M3 16l6 6" /></>,
    <><path d="M4 19V9M10 19V5M16 19v-7M22 19V2" /><path d="M2 19h21" /></>,
    <><circle cx="12" cy="12" r="3.2" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
    <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="m16.5 8.5 1.8 1.8 3.2-3.6" /></>,
    <><path d="M4 20V10M10 20V4M16 20v-7M22 20V7" /><path d="m3 7 6-4 6 5 7-5" /></>,
  ];

  return <span className={styles.benefitIcon} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[index % icons.length]}
    </svg>
  </span>;
}

type AiBenefitsSectionProps = {
  title?: string;
  description?: string;
  items?: readonly { title: string; description: string }[];
  headingId?: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  titleAccent?: string;
  contentSizedCards?: boolean;
};

export function AiBenefitsSection({
  title = aiConsultingPage.benefits.title,
  description = aiConsultingPage.benefits.description,
  items = aiConsultingPage.benefits.items,
  headingId = 'ai-benefits-title',
  imageSrc = '/images/pulseAi/ai-development/ai-consulting-hero-banner.webp',
  imageAlt = '',
  videoSrc,
  titleAccent,
  contentSizedCards = false,
}: AiBenefitsSectionProps = {}) {
  const reduceMotion = useReducedMotion();
  const [reduceReady, setReduceReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Keep SSR markup identical; only apply reduced-motion after mount.
  const reduce = reduceReady ? Boolean(reduceMotion) : false;
  const accentStart = titleAccent ? title.indexOf(titleAccent) : -1;
  const titleContent = accentStart >= 0 && titleAccent ? <>
    {title.slice(0, accentStart)}<span>{titleAccent}</span>{title.slice(accentStart + titleAccent.length)}
  </> : title;

  useEffect(() => {
    setReduceReady(true);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;
    if (reduce) {
      video.pause();
      return;
    }
    void video.play().catch(() => {
      // Autoplay can be blocked; poster image remains visible.
    });
  }, [reduce, videoSrc]);

  return <section className={`${styles.section} ${styles.benefits} ${contentSizedCards ? styles.benefitsContentSized : ''}`} aria-labelledby={headingId}>
    <div className={styles.benefitsLayout}>
        <motion.div
          className={styles.benefitIntro}
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            className={styles.benefitImage}
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1080px) 92vw, 42vw"
            unoptimized
            loading="lazy"
            decoding="async"
            aria-hidden={imageAlt ? undefined : true}
          />
          {videoSrc ? <video
            ref={videoRef}
            className={styles.benefitVideo}
            autoPlay={!reduce}
            muted
            loop
            playsInline
            preload="metadata"
            poster={imageSrc}
            tabIndex={-1}
            aria-hidden="true"
          >
            <source src={videoSrc} type="video/mp4" />
          </video> : null}
          <div className={styles.benefitIntroContent}>
            <h2 id={headingId}>{titleContent}</h2>
            <p>{description}</p>
          </div>
        </motion.div>

        <div className={styles.benefitGrid}>
          {items.map((item, index) => <motion.article
            className={styles.benefitCard}
            key={item.title}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: reduce ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <BenefitIcon index={index} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.article>)}
        </div>
    </div>
  </section>;
}
