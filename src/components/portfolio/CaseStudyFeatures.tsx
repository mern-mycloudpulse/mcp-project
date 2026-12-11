'use client';

import Image from 'next/image';
import { useContactModal } from '@/components/ContactModalProvider';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy, ProjectFeature } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyFeatures.module.scss';

export type CaseStudyFeatureItem = {
  title: string;
  description: string;
  icon?: string;
};

export type CaseStudyFeaturesProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: ReadonlyArray<CaseStudyFeatureItem> | CaseStudyFeatureItem[] | ProjectFeature[];
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  project?: ProjectCaseStudy;
  className?: string;
};

export function CaseStudyFeatures({
  id = 'features',
  title,
  description,
  items,
  image,
  imageAlt,
  imageWidth = 1024,
  imageHeight = 608,
  ctaText,
  ctaHref,
  onCtaClick,
  project,
  className = '',
}: CaseStudyFeaturesProps) {
  const { openPopupModal } = useContactModal();

  const resolvedTitle = title ?? (project ? `What makes ${project.name} work` : 'Delivered Features');
  const resolvedDescription =
    description ??
    'Capabilities organized around user and business requirements confirmed in the product interface.';

  const resolvedItems: CaseStudyFeatureItem[] = items
    ? (items as CaseStudyFeatureItem[])
    : project?.features
    ? project.features.map((f) => ({ title: f.title, description: f.description }))
    : [];

  const resolvedImage = image ?? project?.image ?? '/images/portfolio/boomflix/features.webp';
  const resolvedImageAlt = imageAlt ?? `${resolvedTitle} interface showcase`;
  const resolvedCta = ctaText ?? 'Book Free Consultation';

  const handleCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      openPopupModal();
    }
  };

  return (
    <section className={`${styles.featuresSection} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        {/* Section Header with Center-Aligned Description */}
        <PortfolioReveal className={styles.sectionHeader}>
          <h2 id={`${id}-heading`} className={styles.sectionHeading}>
            {resolvedTitle}
          </h2>
          {resolvedDescription && (
            <p className={styles.sectionDescription}>{resolvedDescription}</p>
          )}
        </PortfolioReveal>

        {/* 2-Column Layout: Sticky Left Image & Scrolling Right Features */}
        <div className={styles.featuresGrid}>
          {/* Top-Aligned Sticky Image Container */}
          <div className={styles.mediaColumn}>
            <PortfolioReveal className={styles.imageCard}>
              <Image
                src={resolvedImage}
                alt={resolvedImageAlt}
                width={imageWidth}
                height={imageHeight}
                className={styles.featureImage}
                sizes="(max-width: 980px) 100vw, 55vw"
                loading="lazy"
                unoptimized
              />
            </PortfolioReveal>
          </div>

          {/* Scrolling Features List */}
          <div className={styles.contentColumn}>
            <ol className={styles.featureList}>
              {resolvedItems.map((item, index) => (
                <PortfolioReveal
                  key={item.title || index}
                  delay={(index % 4) * 0.05}
                  y={14}
                >
                  <li className={styles.featureItem}>
                    <span className={styles.featureNum} aria-hidden="true">
                      {index + 1}
                    </span>
                    <div className={styles.featureBody}>
                      <h3 className={styles.featureTitle}>{item.title}</h3>
                      <p className={styles.featureDesc}>{item.description}</p>
                    </div>
                  </li>
                </PortfolioReveal>
              ))}
            </ol>

            {resolvedCta && (
              <PortfolioReveal className={styles.actionWrap} delay={0.1}>
                {ctaHref ? (
                  <a href={ctaHref} className={styles.ctaButton}>
                    {resolvedCta}
                    <span className={styles.ctaArrow} aria-hidden="true">→</span>
                  </a>
                ) : (
                  <button type="button" className={styles.ctaButton} onClick={handleCtaClick}>
                    {resolvedCta}
                    <span className={styles.ctaArrow} aria-hidden="true">→</span>
                  </button>
                )}
              </PortfolioReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
