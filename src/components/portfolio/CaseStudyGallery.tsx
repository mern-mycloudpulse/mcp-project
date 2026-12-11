'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyGallery.module.scss';

export type CaseStudyGalleryItem = {
  image: string;
  imageAlt?: string;
  kind?: 'web' | 'mobile';
};

export type CaseStudyGalleryProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: ReadonlyArray<string | CaseStudyGalleryItem> | Array<string | CaseStudyGalleryItem>;
  project?: ProjectCaseStudy;
  className?: string;
};

type GalleryTab = 'desktop' | 'mobile';

function ZoomIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
      <path d="M11 8v6M8 11h6" />
    </svg>
  );
}

function LazyGalleryImage({
  src,
  alt,
  width,
  height,
  sizes,
  useNaturalHeight = false,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  useNaturalHeight?: boolean;
  priority?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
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
      { rootMargin: '140px 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  return (
    <span
      ref={ref}
      className={styles.lazyShot}
      style={{ aspectRatio: useNaturalHeight && loaded ? 'auto' : `${width} / ${height}` }}
    >
      {!loaded && (
        <span className={styles.lazyShotLoading} aria-hidden="true">
          <span className={styles.lazyShotSpinner} />
        </span>
      )}
      {active ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`${styles.cardImage}${loaded ? ` ${styles.cardImageLoaded}` : ''}`}
          sizes={sizes}
          unoptimized
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          style={{ width: '100%', height: 'auto' }}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
      ) : null}
    </span>
  );
}

export function CaseStudyGallery({
  id = 'visuals',
  title = 'Annotated Product Visuals',
  description = 'Interface references below call out confirmed discovery elements across web and mobile experiences.',
  items,
  project: _project,
  className = '',
}: CaseStudyGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<GalleryTab>('desktop');

  const resolvedTitle = title;
  const resolvedDescription = description;

  const shots = useMemo(() => {
    const source = items ?? [
      '/images/portfolio/boomflix/mobile-1.webp',
      '/images/portfolio/boomflix/annotated-product-visuals-1.webp',
      '/images/portfolio/boomflix/annotated-product-visuals-2.webp',
      '/images/portfolio/boomflix/features.webp',
    ];

    return source.map((item, index) => {
      const image = typeof item === 'string' ? item : item.image;
      const imageAlt =
        typeof item === 'string' ? `Product screenshot ${index + 1}` : item.imageAlt || `Product screenshot ${index + 1}`;
      const kind = typeof item === 'string' ? undefined : item.kind;
      return {
        image,
        imageAlt,
        kind: (kind ?? (/mobile/i.test(image) ? 'mobile' : 'web')) as 'web' | 'mobile',
      };
    });
  }, [items]);

  const webShots = shots.filter((shot) => shot.kind === 'web');
  const mobileShots = shots.filter((shot) => shot.kind === 'mobile');
  const hasWeb = webShots.length > 0;
  const hasMobile = mobileShots.length > 0;
  const currentTab: GalleryTab = activeTab === 'mobile' && hasMobile ? 'mobile' : hasWeb ? 'desktop' : 'mobile';
  const visibleShots = currentTab === 'mobile' ? mobileShots : webShots;

  return (
    <section className={`${styles.gallerySection} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        <PortfolioReveal className={styles.sectionHeader}>
          <h2 id={`${id}-heading`} className={styles.sectionHeading}>
            {resolvedTitle}
          </h2>
          {resolvedDescription && <p className={styles.sectionDescription}>{resolvedDescription}</p>}
        </PortfolioReveal>

        {(hasWeb || hasMobile) && (
          <div className={styles.tabs} role="tablist" aria-label="Gallery device view">
            {hasWeb && (
              <button
                type="button"
                role="tab"
                aria-selected={currentTab === 'desktop'}
                className={`${styles.tab} ${currentTab === 'desktop' ? styles.tabActive : ''}`}
                onClick={() => setActiveTab('desktop')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 18v3" />
                </svg>
                Desktop
              </button>
            )}
            {hasMobile && (
              <button
                type="button"
                role="tab"
                aria-selected={currentTab === 'mobile'}
                className={`${styles.tab} ${currentTab === 'mobile' ? styles.tabActive : ''}`}
                onClick={() => setActiveTab('mobile')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="7" y="2" width="10" height="20" rx="2" />
                  <path d="M11 18h2" />
                </svg>
                Mobile
              </button>
            )}
          </div>
        )}

        <div
          className={`${styles.shotsGrid} ${currentTab === 'mobile' ? styles.mobileGrid : styles.webGrid}`}
          role="tabpanel"
        >
          <AnimatePresence mode="wait">
            {visibleShots.map((shot, index) => (
              <motion.div
                key={`${currentTab}-${shot.image}-${index}`}
                className={styles.shotItem}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, delay: index * 0.03 }}
              >
                <button
                  type="button"
                  className={`${styles.shot} ${currentTab === 'mobile' ? styles.mobileShot : styles.webShot}`}
                  onClick={() => setSelectedImage(shot.image)}
                >
                  <span className={styles.shotFrame}>
                    <LazyGalleryImage
                      src={shot.image}
                      alt={shot.imageAlt}
                      width={currentTab === 'mobile' ? 480 : 1200}
                      height={currentTab === 'mobile' ? 860 : 750}
                      useNaturalHeight={currentTab === 'mobile'}
                      sizes={currentTab === 'mobile' ? '(max-width: 600px) 46vw, 25vw' : '(max-width: 800px) 92vw, 50vw'}
                      priority={index < 2}
                    />
                  </span>
                  <span className={styles.zoomBadge} aria-hidden="true">
                    <ZoomIcon />
                  </span>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className={styles.lightboxBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className={styles.lightboxContent}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.lightboxCloseBtn}
                onClick={() => setSelectedImage(null)}
                aria-label="Close modal"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
              <div className={styles.lightboxImageWrap}>
                <Image
                  src={selectedImage}
                  alt="Product Visual Full View"
                  width={1400}
                  height={900}
                  unoptimized
                  sizes="(max-width: 900px) 94vw, 900px"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
