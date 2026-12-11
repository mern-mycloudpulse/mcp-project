'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { useContactModal } from '@/components/ContactModalProvider';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import { portfolioHeroCompositions } from '@/data/portfolio/heroCompositions';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyHero.module.scss';

export type CaseStudyHeroBadgeItem = {
  main: string;
  sub: string;
  type?: 'stream' | 'soundwave' | 'custom';
  icon?: string;
};

export type CaseStudyHeroStatItem = {
  value: string;
  label: string;
};

export type CaseStudyHeroCtaItem = {
  label: string;
  href?: string;
  onClick?: () => void;
};

export type CaseStudyHeroProps = {
  project?: ProjectCaseStudy;
  slug?: string;
  name?: string;
  breadcrumb?: ReadonlyArray<{ label: string; href?: string }> | Array<{ label: string; href?: string }>;
  eyebrow?: string;
  title?: string;
  headline?: string;
  titleAccent?: string;
  description?: string;
  contribution?: string;
  primaryCta?: string | CaseStudyHeroCtaItem;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  secondaryCta?: string | CaseStudyHeroCtaItem;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  secondaryCtaOnClick?: () => void;
  stats?: ReadonlyArray<CaseStudyHeroStatItem> | CaseStudyHeroStatItem[];
  badges?: ReadonlyArray<CaseStudyHeroBadgeItem> | CaseStudyHeroBadgeItem[];
  badge1?: CaseStudyHeroBadgeItem | string;
  badge2?: CaseStudyHeroBadgeItem | string;
  desktopImage?: string;
  desktopScreen?: string;
  webScreen?: string;
  desktopAlt?: string;
  mobileImage?: string;
  mobileScreen?: string;
  mobileAlt?: string;
  addressBar?: string;
  onOpenTrailer?: () => void;
  className?: string;
};

export function CaseStudyHero({
  project,
  slug,
  name,
  breadcrumb,
  title,
  headline,
  titleAccent,
  description,
  contribution,
  primaryCta,
  primaryCtaText,
  primaryCtaHref,
  secondaryCta,
  secondaryCtaText,
  secondaryCtaHref,
  secondaryCtaOnClick,
  stats,
  badges,
  badge1,
  badge2,
  desktopImage,
  desktopScreen,
  webScreen,
  desktopAlt,
  mobileImage: _mobileImage,
  mobileScreen: _mobileScreen,
  mobileAlt: _mobileAlt,
  addressBar: _addressBar,
  onOpenTrailer,
  className = '',
}: CaseStudyHeroProps) {
  const { openPopupModal } = useContactModal();
  const mockupRef = useRef<HTMLDivElement>(null);

  // Resolved values
  const resolvedName = name ?? project?.name ?? 'Case Study';
  const resolvedSlug = slug ?? project?.slug ?? 'case-study';
  const resolvedHeadline = headline ?? title ?? project?.headline ?? resolvedName;
  const resolvedDescription = description ?? project?.description ?? '';
  const resolvedContribution = contribution ?? project?.contribution;

  const resolvedBreadcrumb = breadcrumb ?? [
    { label: 'Portfolio', href: '/portfolio' },
    { label: resolvedName, href: project?.route ?? '#' },
  ];

  // Dynamic CTA resolution: supports string, object, or specific text/href props
  const resolvedPrimaryLabel =
    primaryCtaText ??
    (typeof primaryCta === 'string' ? primaryCta : primaryCta?.label) ??
    project?.heroCta ??
    'Explore Live Showcase';

  const resolvedPrimaryHref =
    primaryCtaHref ??
    (typeof primaryCta === 'object' ? primaryCta.href : undefined) ??
    '#overview';

  const resolvedPrimaryOnClick =
    typeof primaryCta === 'object' ? primaryCta.onClick : undefined;

  const resolvedPrimaryCta: CaseStudyHeroCtaItem = {
    label: resolvedPrimaryLabel,
    href: resolvedPrimaryHref,
    onClick: resolvedPrimaryOnClick,
  };

  const resolvedSecondaryLabel =
    secondaryCtaText ??
    (typeof secondaryCta === 'string' ? secondaryCta : secondaryCta?.label) ??
    project?.secondaryCta ??
    'Watch Demo Reel';

  const resolvedSecondaryHref =
    secondaryCtaHref ??
    (typeof secondaryCta === 'object' ? secondaryCta.href : undefined);

  const resolvedSecondaryOnClick =
    secondaryCtaOnClick ??
    (typeof secondaryCta === 'object' ? secondaryCta.onClick : undefined);

  const resolvedSecondaryCta: CaseStudyHeroCtaItem = {
    label: resolvedSecondaryLabel,
    href: resolvedSecondaryHref,
    onClick: resolvedSecondaryOnClick,
  };

  // Web mockup only: supports webScreen, desktopScreen, desktopImage, or project fallback
  const heroComp = project ? portfolioHeroCompositions[project.slug] : undefined;
  const compMain = heroComp?.images.find((img) => img.role === 'main')?.src;

  const resolvedDesktop =
    webScreen ??
    desktopScreen ??
    desktopImage ??
    compMain ??
    project?.image ??
    '/images/portfolio/boomflix/hero-section.webp';

  const resolvedDesktopAlt = desktopAlt ?? `${resolvedName} Desktop Interface`;

  const resolvedStats: CaseStudyHeroStatItem[] = stats
    ? [...stats]
    : [
        { value: '10M+', label: 'Stream Capacity' },
        { value: '<180ms', label: 'Start Latency' },
        { value: '99.98%', label: 'Uptime Reliability' },
      ];

  const resolvedBadges: CaseStudyHeroBadgeItem[] = (() => {
    if (badges && badges.length > 0) return [...badges];
    const customList: CaseStudyHeroBadgeItem[] = [];
    if (badge1) customList.push(typeof badge1 === 'string' ? { main: badge1, sub: '' } : badge1);
    if (badge2) customList.push(typeof badge2 === 'string' ? { main: badge2, sub: '' } : badge2);
    if (customList.length > 0) return customList;
    return [
      { main: '4K HDR Live Stream', sub: 'Dolby Atmos Audio', type: 'stream' },
      { main: 'Trending Shows', sub: '98% Match Rating', type: 'soundwave' },
    ];
  })();

  const handleSecondaryClick = () => {
    if (onOpenTrailer) {
      onOpenTrailer();
    } else if (resolvedSecondaryCta.onClick) {
      resolvedSecondaryCta.onClick();
    } else {
      openPopupModal();
    }
  };

  return (
    <section id="hero" className={`${styles.hero} ${className}`} aria-labelledby={`${resolvedSlug}-title`}>
      {/* Dynamic Background with Ambient Glow Orbs and Subtle Grid lines */}
      <div className={styles.ambient} aria-hidden="true">
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
        <div className={styles.gridBg} />
      </div>

      <div className={`${styles.container} ${styles.heroGrid}`}>
        {/* Left Column - Strictly Left-Aligned Description & Headings */}
        <PortfolioReveal className={styles.heroCopy}>
          {resolvedBreadcrumb.length > 0 && (
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              {resolvedBreadcrumb.map((crumb, idx) => (
                <span key={idx}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
                </span>
              ))}
            </nav>
          )}

          <h1 id={`${resolvedSlug}-title`} className={styles.heroTitle}>
            {resolvedHeadline}{' '}
            {titleAccent && <span className={styles.gradientText}>{titleAccent}</span>}
          </h1>

          {resolvedDescription && (
            <p className={styles.heroDesc}>{resolvedDescription}</p>
          )}

          {resolvedContribution && (
            <p className={styles.heroContribution}>{resolvedContribution}</p>
          )}

          <div className={styles.ctaGroup}>
            {resolvedPrimaryCta.href ? (
              <a href={resolvedPrimaryCta.href} className={`${styles.btn} ${styles.btnPrimary}`}>
                <span>{resolvedPrimaryCta.label}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M7 13l5 5 5-5M12 4v14" />
                </svg>
              </a>
            ) : (
              <button
                type="button"
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={resolvedPrimaryCta.onClick}
              >
                <span>{resolvedPrimaryCta.label}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M7 13l5 5 5-5M12 4v14" />
                </svg>
              </button>
            )}

            <button
              type="button"
              className={`${styles.btn} ${styles.btnSecondary}`}
              onClick={handleSecondaryClick}
            >
              <span>{resolvedSecondaryCta.label}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </PortfolioReveal>

        {/* Visual stays opaque from first paint — LCP image must not wait on Framer opacity. */}
        <div className={styles.heroVisual}>
          <div
            className={styles.heroStage}
            onMouseMove={(event) => {
              const stage = event.currentTarget;
              const mockup = mockupRef.current;
              if (!mockup) return;
              const rect = stage.getBoundingClientRect();
              const x = event.clientX - rect.left - rect.width / 2;
              const y = event.clientY - rect.top - rect.height / 2;
              const rotX = (y / (rect.height / 2)) * -9;
              const rotY = (x / (rect.width / 2)) * 12;
              mockup.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
            }}
            onMouseLeave={() => {
              if (mockupRef.current) {
                mockupRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
              }
            }}
          >
            <div className={styles.mockupWrap} ref={mockupRef}>
              <div className={styles.mockupDesktop}>
                <div className={styles.mockupFrame}>
                  <Image
                    src={resolvedDesktop}
                    alt={resolvedDesktopAlt}
                    width={1200}
                    height={750}
                    priority
                    unoptimized
                    sizes="(max-width: 980px) 92vw, min(560px, 50vw)"
                    style={{ width: '100%', height: 'auto' }}
                  />
                </div>
              </div>

              {resolvedBadges[0] && (
                <div className={`${styles.floatingBadge} ${styles.badgeStream}`}>
                  {resolvedBadges[0].type === 'soundwave' ? (
                    <div className={styles.soundBars} aria-hidden="true">
                      <span /><span /><span /><span />
                    </div>
                  ) : (
                    <div className={styles.badgeIcon} aria-hidden="true">▶</div>
                  )}
                  <div>
                    <div className={styles.badgeMain}>{resolvedBadges[0].main}</div>
                    <div className={styles.badgeSub}>{resolvedBadges[0].sub}</div>
                  </div>
                </div>
              )}

              {resolvedBadges[1] && (
                <div
                  className={`${styles.floatingBadge} ${styles.badgeSound}`}
                  title={resolvedBadges[1].type === 'stream' ? undefined : 'Equalizer animation'}
                >
                  {resolvedBadges[1].type === 'stream' ? (
                    <div className={styles.badgeIcon} aria-hidden="true">▶</div>
                  ) : (
                    <div className={styles.soundBars} aria-hidden="true">
                      <span /><span /><span /><span />
                    </div>
                  )}
                  <div>
                    <div className={styles.badgeMain}>{resolvedBadges[1].main}</div>
                    <div className={styles.badgeSub}>{resolvedBadges[1].sub}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {resolvedStats.length > 0 && (
          <PortfolioReveal className={styles.heroStatsWrap} delay={0.1}>
            <div className={styles.heroStats}>
              {resolvedStats.map((stat) => (
                <div key={stat.label}>
                  <span className={styles.statNumber}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </PortfolioReveal>
        )}
      </div>
    </section>
  );
}
