'use client';

import Image from 'next/image';
import { useContactModal } from '@/components/ContactModalProvider';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyOverview.module.scss';

export type CaseStudyFactItem = {
  label: string;
  value: string;
  icon?: string;
};

export type CaseStudyOverviewParagraphPart = {
  bold?: string;
  text: string;
};

export type CaseStudyOverviewParagraph =
  | string
  | {
      parts: ReadonlyArray<CaseStudyOverviewParagraphPart> | CaseStudyOverviewParagraphPart[];
    };

export type CaseStudyOverviewProps = {
  id?: string;
  project?: ProjectCaseStudy;
  eyebrow?: string;
  title?: string;
  paragraphs?: ReadonlyArray<CaseStudyOverviewParagraph> | CaseStudyOverviewParagraph[];
  facts?: ReadonlyArray<CaseStudyFactItem> | CaseStudyFactItem[];
  showFacts?: boolean;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  className?: string;
};

export function CaseStudyOverview({
  id = 'overview',
  project,
  title,
  paragraphs,
  image,
  imageAlt,
  imageWidth = 1024,
  imageHeight = 608,
  ctaText,
  ctaHref,
  onCtaClick,
  className = '',
}: CaseStudyOverviewProps) {
  const { openPopupModal } = useContactModal();

  const resolvedTitle = title ?? (project ? `Project Summary: ${project.name}` : 'Project Summary');

  const resolvedParagraphs = paragraphs
    ? paragraphs
    : project?.overview?.paragraphs
      ? project.overview.paragraphs
      : [];

  const resolvedImage = image ?? project?.image ?? '/images/portfolio/boomflix/project-summary.webp';
  const resolvedImageAlt = imageAlt ?? project?.imageAlt ?? `${resolvedTitle} preview showcase`;
  const resolvedCta = ctaText ?? project?.secondaryCta ?? 'Start Your Project Now';

  const handleCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      openPopupModal();
    }
  };

  const mediaCard = (
    <div className={styles.imageCard}>
      <Image
        src={resolvedImage}
        alt={resolvedImageAlt}
        width={imageWidth}
        height={imageHeight}
        className={styles.overviewImage}
        sizes="(max-width: 980px) 100vw, 50vw"
        unoptimized
      />
      <div className={styles.mediaGlow} aria-hidden="true" />
    </div>
  );

  return (
    <section className={`${styles.overview} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        <div className={styles.overviewPanel}>
          <div className={styles.overviewGrid}>
            <PortfolioReveal className={styles.overviewMedia}>{mediaCard}</PortfolioReveal>

            <div className={styles.overviewCopy}>
              <PortfolioReveal className={styles.overviewIntro}>
                <h2 id={`${id}-heading`} className={styles.sectionHeading}>
                  {resolvedTitle}
                </h2>
              </PortfolioReveal>

              <PortfolioReveal className={styles.overviewMediaMobile} delay={0.04}>
                {mediaCard}
              </PortfolioReveal>

              <PortfolioReveal className={styles.overviewBody} delay={0.06}>
                <div className={styles.paragraphs}>
                  {resolvedParagraphs.map((paragraph, index) => {
                    if (typeof paragraph === 'string') {
                      return <p key={index}>{paragraph}</p>;
                    }
                    return (
                      <p key={index}>
                        {paragraph.parts.map((part, partIdx) => (
                          <span key={partIdx}>
                            {part.bold ? part.bold : null}
                            {part.text}
                          </span>
                        ))}
                      </p>
                    );
                  })}
                </div>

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
          </div>

        </div>
      </div>
    </section>
  );
}
