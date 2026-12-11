'use client';

import { useState } from 'react';
import {
  CaseStudyHero,
  type CaseStudyHeroProps,
  type CaseStudyHeroBadgeItem,
} from '@/components/portfolio/CaseStudyHero';
import { BoomFlixTrailerModal } from '@/components/boomFlixPreview/BoomFlixTrailerModal';

const hero = {
  badge: 'Entertainment & Media · Digital Content Platform',
  title: 'Next-Gen Entertainment & Content',
  titleAccent: 'Discovery Engine',
  description:
    'BoomFlix is a custom-engineered digital entertainment platform built to connect audiences with cinema, episodic short-dramas, and digital media through an intuitive, buffer-free, and accessible user experience.',
  contribution:
    'Engineered by MyCloudPulse to combine high-velocity content discovery, organized media cataloging, frictionless navigation, and deep user retention within a unified branded ecosystem.',
  primaryCta: 'Explore Live Showcase',
  primaryHref: '#showcase',
  secondaryCta: 'Watch Demo Reel',
  stats: [
    { value: '10M+', label: 'Stream Capacity' },
    { value: '<180ms', label: 'Start Latency' },
    { value: '99.98%', label: 'Uptime Reliability' },
  ],
  desktopImage: '/images/portfolio/boomflix/hero-section.webp',
  desktopAlt: 'BoomFlix Desktop Entertainment Interface',
  mobileImage: '/images/portfolio/boomflix/mobile-1.webp',
  mobileAlt: 'BoomFlix Mobile Drama Experience',
  addressBar: 'https://boomflix.tv/discover',
  badges: [
    { main: '4K HDR Live Stream', sub: 'Dolby Atmos Audio', type: 'stream' as const },
    { main: 'Trending Shows', sub: '98% Match Rating', type: 'soundwave' as const },
  ],
};

export type BoomFlixHeroProps = Partial<CaseStudyHeroProps> & {
  title?: string;
  webScreen?: string;
  desktopScreen?: string;
  mobileScreen?: string;
  primaryCtaText?: string;
  secondaryCtaText?: string;
  badge1?: CaseStudyHeroBadgeItem | string;
  badge2?: CaseStudyHeroBadgeItem | string;
};

export function BoomFlixHero({
  eyebrow,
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
  webScreen,
  desktopScreen,
  desktopImage,
  desktopAlt,
  mobileScreen,
  mobileImage,
  mobileAlt,
  addressBar,
  onOpenTrailer,
  ...rest
}: BoomFlixHeroProps = {}) {
  const [trailerOpen, setTrailerOpen] = useState(false);

  const handleOpenTrailer = () => {
    if (onOpenTrailer) {
      onOpenTrailer();
    } else {
      setTrailerOpen(true);
    }
  };

  return (
    <>
      <CaseStudyHero
        slug="boomflix"
        name="BoomFlix"
        breadcrumb={[
          { label: 'Portfolio', href: '/portfolio' },
          { label: 'BoomFlix', href: '/boomFlix' },
        ]}
        eyebrow={eyebrow ?? hero.badge}
        headline={headline ?? title ?? hero.title}
        titleAccent={titleAccent ?? hero.titleAccent}
        description={description ?? hero.description}
        contribution={contribution ?? hero.contribution}
        primaryCta={primaryCta ?? (primaryCtaText ? { label: primaryCtaText, href: primaryCtaHref ?? hero.primaryHref } : {
          label: hero.primaryCta,
          href: hero.primaryHref,
        })}
        primaryCtaText={primaryCtaText}
        primaryCtaHref={primaryCtaHref}
        secondaryCta={secondaryCta ?? (secondaryCtaText ? { label: secondaryCtaText, onClick: secondaryCtaOnClick ?? handleOpenTrailer } : {
          label: hero.secondaryCta,
          onClick: handleOpenTrailer,
        })}
        secondaryCtaText={secondaryCtaText}
        secondaryCtaHref={secondaryCtaHref}
        secondaryCtaOnClick={secondaryCtaOnClick}
        stats={stats ?? hero.stats}
        badges={badges}
        badge1={badge1 ?? (badges ? undefined : hero.badges[0])}
        badge2={badge2 ?? (badges ? undefined : hero.badges[1])}
        desktopImage={desktopImage ?? desktopScreen ?? webScreen ?? hero.desktopImage}
        desktopAlt={desktopAlt ?? hero.desktopAlt}
        mobileImage={mobileImage ?? mobileScreen ?? hero.mobileImage}
        mobileAlt={mobileAlt ?? hero.mobileAlt}
        addressBar={addressBar ?? hero.addressBar}
        onOpenTrailer={handleOpenTrailer}
        {...rest}
      />
      <BoomFlixTrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} />
    </>
  );
}
