'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { aiConsultingPage } from '@/data/pulse-ai/aiConsultingPage';
import styles from './AiDevelopmentPage.module.scss';

const FALLBACK_IMAGE = '/images/industries/cards/startup.webp';

const serviceImages: Record<string, string> = {
  'Generative AI': '/images/pulseAi/generative-ai-development/banner.webp',
  'LLM Dev': '/images/pulseAi/llm-development-services/banner.webp',
  'AI Chatbots': '/images/pulseAi/ai-chatbot-development-services/banner.webp',
  'AI Agents': '/images/hero-images/agentic-ai-and-ai-agents.webp',
  'AI App Dev': '/images/hero-images/ai-powered-app-development.webp',
  'AI Integration': '/images/hero-images/ai-integration-services.webp',
  'AI Model Dev': '/images/pulseAi/ai-model-development/hero_section.webp',
  'AI Deployment': '/images/pulseAi/ai-deployment-services/hero_section.webp',
  'AI & ML Solutions': '/images/pulseAi/ai-ml-consulting-services/hero_section.webp',
  'Prompt Coding': '/images/pulseAi/prompt-coding-services/banner.webp',
  'Video Coding': '/images/pulseAi/video-coding-services/banner.webp',
  'AI Software Dev': '/images/pulseAi/ai-software-development-services/banner.webp',
};

type DevelopmentMediaItem = {
  title: string;
  image?: string;
  href?: string;
  number?: string;
  description?: string;
};

type AiDevelopmentServicesSectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: readonly DevelopmentMediaItem[];
  headingId?: string;
  ariaLabel?: string;
  columns?: 3 | 4;
  showNumbers?: boolean;
  /** Only use for above-the-fold grids. Mid-page industries must stay false so hero wins LCP. */
  priorityFirstCards?: boolean;
};

function CardMedia({ src, priority = false }: { src: string; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(priority);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  useEffect(() => {
    if (active) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setActive(true);
        observer.disconnect();
      },
      // Prefetch a bit earlier so cards are ready when they enter view.
      { rootMargin: '280px 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div
      ref={ref}
      className={`${styles.developmentMediaSlot}${loaded ? ` ${styles.developmentMediaSlotLoaded}` : ''}`}
      aria-busy={!loaded}
      aria-hidden="true"
    >
      {!loaded ? (
        <span className={styles.developmentMediaLoading}>
          <span className={styles.developmentMediaSpinner} />
        </span>
      ) : null}
      {active ? (
        <Image
          className={`${styles.developmentMediaImage}${loaded ? ` ${styles.developmentMediaImageLoaded}` : ''}`}
          src={src || FALLBACK_IMAGE}
          alt=""
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 900px) 46vw, (max-width: 1200px) 31vw, 24vw"
          unoptimized
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
      ) : null}
    </div>
  );
}

export function AiDevelopmentServicesSection({
  eyebrow,
  title,
  description,
  items,
  headingId = 'ai-development-title',
  ariaLabel = 'AI development services',
  columns = 4,
  showNumbers = true,
  priorityFirstCards = false,
}: AiDevelopmentServicesSectionProps = {}) {
  const reduce = useReducedMotion();
  const { development } = aiConsultingPage;
  const sectionTitle = title ?? development.title;
  const sectionItems: readonly DevelopmentMediaItem[] = items ?? development.items.map((name, index) => ({
    title: name,
    image: serviceImages[name] ?? FALLBACK_IMAGE,
    href: development.hrefs[index],
  }));

  return (
    <section className={`${styles.section} ${styles.development}`} aria-labelledby={headingId}>
      <div className="wrap">
        <motion.div
          className={styles.developmentHead}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && <span className={styles.developmentEyebrow}>{eyebrow}</span>}
          <h2 id={headingId}>{sectionTitle}</h2>
          {description && <p>{description}</p>}
        </motion.div>

        <div
          className={`${styles.developmentGrid} ${columns === 3 ? styles.developmentGridThree : ''}`}
          aria-label={ariaLabel}
        >
          {sectionItems.map((item, index) => {
            const imageSrc = item.image || serviceImages[item.title] || FALLBACK_IMAGE;
            const cardVisual = (
              <>
                <CardMedia src={imageSrc} priority={priorityFirstCards && index < 2} />
                <span className={styles.developmentShade} aria-hidden="true" />
                <span className={styles.developmentCardContent}>
                  {showNumbers && (
                    <span className={styles.developmentNumber}>
                      {item.number ?? String(index + 1).padStart(2, '0')}
                    </span>
                  )}
                  <span className={styles.developmentTitle}>{item.title}</span>
                  <span className={styles.developmentArrow} aria-hidden="true"><CtaArrowIcon /></span>
                  {item.description && (
                    <span className={styles.developmentDescription}>{item.description}</span>
                  )}
                </span>
              </>
            );

            return (
              <motion.article
                className={styles.developmentCard}
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08, margin: '120px 0px' }}
                transition={{
                  duration: 0.45,
                  delay: reduce ? 0 : Math.min(index, 3) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {item.href ? (
                  <Link href={item.href} className={styles.developmentLink}>
                    {cardVisual}
                  </Link>
                ) : (
                  <div className={styles.developmentLink}>{cardVisual}</div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
