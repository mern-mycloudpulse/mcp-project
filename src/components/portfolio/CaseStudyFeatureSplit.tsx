'use client';

import Image from 'next/image';
import { useContactModal } from '@/components/ContactModalProvider';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyFeatureSplit.module.scss';

export type CaseStudyFeatureSplitVariant = 'challenge' | 'solution';
export type CaseStudyFeatureSplitTheme = 'light' | 'dark';
export type CaseStudyFeatureSplitMediaPosition = 'left' | 'right';

export type CaseStudyQuoteData = {
  text: string;
  logo?: string;
  meta?: string;
};

export type CaseStudyFeatureSplitProps = {
  id?: string;
  variant?: CaseStudyFeatureSplitVariant;
  theme?: CaseStudyFeatureSplitTheme;
  mediaPosition?: CaseStudyFeatureSplitMediaPosition;
  accent?: 'primary' | 'secondary';
  eyebrow?: string;
  title?: string;
  intro?: string;
  paragraphs?: ReadonlyArray<string> | string[];
  bullets?: ReadonlyArray<string> | string[];
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  quote?: CaseStudyQuoteData;
  className?: string;
  project?: ProjectCaseStudy;
};

export function CaseStudyFeatureSplit({
  id,
  variant,
  theme,
  mediaPosition,
  accent,
  title,
  intro,
  paragraphs,
  bullets,
  image,
  imageAlt,
  imageWidth = 1024,
  imageHeight = 608,
  ctaText,
  ctaHref,
  onCtaClick,
  quote,
  className = '',
  project,
}: CaseStudyFeatureSplitProps) {
  const { openPopupModal } = useContactModal();

  const isSolution = variant === 'solution';
  const sourceData = isSolution ? project?.solution : project?.challenge;

  const resolvedId = id ?? (isSolution ? 'solution' : 'challenge');
  const resolvedTheme = theme ?? (isSolution ? 'dark' : 'light');
  const resolvedMediaPosition = mediaPosition ?? (isSolution ? 'right' : 'left');
  const resolvedAccent = accent ?? (isSolution ? 'secondary' : 'primary');
  const resolvedTitle = title ?? (isSolution ? 'Project Solutions' : 'Project Challenges');

  const resolvedIntro =
    intro ??
    (paragraphs && paragraphs[0]) ??
    (sourceData?.paragraphs ? sourceData.paragraphs[0] : undefined);

  const additionalParagraphs = paragraphs
    ? paragraphs.slice(intro ? 0 : 1)
    : sourceData?.paragraphs
      ? sourceData.paragraphs.slice(1)
      : [];

  const resolvedBullets = bullets ?? sourceData?.bullets ?? [];
  const resolvedImage = image ?? project?.image ?? '/images/portfolio/boomflix/project-challenge.webp';
  const resolvedImageAlt = imageAlt ?? `${resolvedTitle} showcase mockup`;
  const resolvedCta = ctaText ?? (isSolution ? 'Discuss Your Project With Experts' : undefined);

  const handleCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      openPopupModal();
    }
  };

  const isMediaLeft = resolvedMediaPosition === 'left';

  const mediaInner = (
    <div className={styles.phoneFrame}>
      <div className={styles.frameBackdrop} aria-hidden="true" />
      <div className={styles.dotPattern} aria-hidden="true" />
      <Image
        src={resolvedImage}
        alt={resolvedImageAlt}
        width={imageWidth}
        height={imageHeight}
        className={styles.frameImage}
        sizes="(max-width: 980px) 100vw, 48vw"
        unoptimized
      />
    </div>
  );

  const mediaElement = (
    <div className={`${styles.mediaColumn} ${resolvedAccent === 'secondary' ? styles.accentSecondary : styles.accentPrimary}`}>
      <PortfolioReveal className={styles.mediaCard} delay={isMediaLeft ? 0 : 0.06}>
        {mediaInner}
      </PortfolioReveal>
    </div>
  );

  const copyElement = (
    <div className={styles.copyColumn}>
      <PortfolioReveal className={styles.copyIntro} delay={isMediaLeft ? 0.06 : 0}>
        <h2 className={styles.heading}>{resolvedTitle}</h2>
      </PortfolioReveal>

      <PortfolioReveal
        className={`${styles.mediaColumnMobile} ${resolvedAccent === 'secondary' ? styles.accentSecondary : styles.accentPrimary}`}
        delay={0.04}
      >
        <div className={styles.mediaCard}>{mediaInner}</div>
      </PortfolioReveal>

      <PortfolioReveal className={styles.copyBody} delay={isMediaLeft ? 0.08 : 0.06}>
        {resolvedIntro && <p className={styles.intro}>{resolvedIntro}</p>}

        {additionalParagraphs.map((p, idx) => (
          <p key={idx} className={styles.intro}>
            {p}
          </p>
        ))}

        {resolvedBullets.length > 0 && (
          <ul className={styles.bulletList}>
            {resolvedBullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        )}

        {resolvedCta && (
          <div className={styles.actionWrap}>
            {ctaHref ? (
              <a href={ctaHref} className={styles.ctaButton}>
                {resolvedCta}
                <span className={styles.ctaArrow} aria-hidden="true">
                  →
                </span>
              </a>
            ) : (
              <button type="button" className={styles.ctaButton} onClick={handleCtaClick}>
                {resolvedCta}
                <span className={styles.ctaArrow} aria-hidden="true">
                  →
                </span>
              </button>
            )}
          </div>
        )}
      </PortfolioReveal>
    </div>
  );

  return (
    <section
      className={`${styles.section} ${resolvedTheme === 'dark' ? styles.darkTheme : styles.lightTheme} ${isMediaLeft ? styles.mediaLeft : styles.mediaRight} ${className}`}
      id={resolvedId}
      aria-label={resolvedTitle}
    >
      <div className={styles.container}>
        <div className={styles.grid}>
          {isMediaLeft ? (
            <>
              {mediaElement}
              {copyElement}
            </>
          ) : (
            <>
              {copyElement}
              {mediaElement}
            </>
          )}
        </div>

        {quote && (
          <PortfolioReveal className={styles.quoteWrapper} delay={0.12}>
            <div className={styles.quoteCard}>
              {quote.logo && (
                <Image
                  src={quote.logo}
                  alt="Quote Brand Icon"
                  width={56}
                  height={44}
                  className={styles.quoteLogo}
                  unoptimized
                  loading="lazy"
                  decoding="async"
                />
              )}
              <blockquote className={styles.quoteText}>&ldquo;{quote.text}&rdquo;</blockquote>
              {quote.meta && <span className={styles.quoteMeta}>{quote.meta}</span>}
            </div>
          </PortfolioReveal>
        )}
      </div>
    </section>
  );
}
