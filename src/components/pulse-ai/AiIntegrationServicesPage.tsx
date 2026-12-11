'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AiPulseCardsSection } from '@/components/pulse-ai/AiPulseCardsSection';
import { AiPulseOverviewSection } from '@/components/pulse-ai/AiPulseOverviewSection';
import { AiPulseProcessSection } from '@/components/pulse-ai/AiPulseProcessSection';
import { AiPulseWhySection } from '@/components/pulse-ai/AiPulseWhySection';
import { AiServiceReferenceHero } from '@/components/AiServiceReferenceHero';
import { AiTestimonialsCarousel } from '@/components/AiTestimonialsCarousel';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { LifeAt } from '@/components/LifeAt';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { aiIntegrationServicesPage as content } from '@/data/pulse-ai/aiIntegrationServicesPage';
import base from './AiChatbotDevelopmentPage.module.scss';
import styles from './AiIntegrationServicesPage.module.scss';

const industryIcons: Record<string, ReactNode> = {
  Finance: <><path d="M3 9h18L12 4 3 9ZM5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/></>,
  Healthcare: <><path d="M12 21s-7-4.4-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.6-7 11-7 11Z"/><path d="M8.5 12h2l1-2.5 1.5 5 1-2.5h2"/></>,
  'E-Commerce': <><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 8H7"/><circle cx="10" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></>,
  Manufacturing: <><path d="M3 21V9l6 3V8l6 4V5l6 4v12Z"/><path d="M7 17h2M12 17h2M17 17h2"/></>,
  SaaS: <><path d="M7 18h11a4 4 0 0 0 .5-8A6 6 0 0 0 7.2 8.3 4.8 4.8 0 0 0 7 18Z"/><path d="M9 13h6M12 10v6"/></>,
  Retail: <><path d="M4 9v11h16V9M3 9h18l-2-5H5Z"/><path d="M8 20v-5h4v5"/></>,
  Education: <><path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11.5V16c3.5 2.7 8.5 2.7 12 0v-4.5M22 9v6"/></>,
  Media: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3Z"/></>,
  Travel: <><path d="m3 11 18-7-7 18-3-8Z"/><path d="m11 14 4-4"/></>,
  'Real Estate': <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
  Automotive: <><path d="m5 11 1.7-5h10.6l1.7 5"/><path d="M4 11h16a2 2 0 0 1 2 2v4H2v-4a2 2 0 0 1 2-2Z"/><circle cx="6" cy="16" r="1.5"/><circle cx="18" cy="16" r="1.5"/></>,
};

function Icon({ children, className }: { children: ReactNode; className: string }) {
  return <span className={className} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg></span>;
}

export function AiIntegrationServicesPage() {
  const reduce = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reduce ? false as const : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  });

  return <div className={`${base.page} ${styles.page}`}>
    <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: content.hero.title, path: '/ai-integration-services' }])} />
    <JsonLd data={serviceJsonLd(content.hero.title, content.hero.description, `${SITE_URL}/ai-integration-services`)} />

    <AiServiceReferenceHero title={content.hero.title} description={content.hero.description} cta={content.hero.cta} headingId="ai-integration-hero-title" backgroundImage={content.hero.image} />
    <ClientLogosMarquee />

    <AiPulseOverviewSection
      eyebrow="Smarter connected operations"
      title={content.overview.title}
      paragraphs={content.overview.paragraphs}
      visual={{
        src: content.overview.image,
        alt: 'Enterprise systems connected through an AI integration layer',
        width: 1600,
        height: 900,
      }}
      headingId="integration-overview-title"
    />

    <AiPulseCardsSection
      eyebrow="Integration capabilities"
      title={content.services.title}
      description={content.services.description}
      items={content.services.items}
      headingId="integration-services-title"
      maxItems={6}
    />

    <AiPulseProcessSection eyebrow="Structured delivery" title={content.process.title} description={content.process.description} items={content.process.items} headingId="integration-process-title" />

    <section className={`${base.section} ${styles.engagement}`} aria-labelledby="integration-engagement-title"><div className="wrap">
      <motion.header className={styles.sectionHead} {...reveal()}><span className={base.eyebrow}>Flexible collaboration</span><h2 id="integration-engagement-title">{content.engagement.title}</h2><p>{content.engagement.description}</p></motion.header>
      <div className={styles.engagementGrid}>{content.engagement.items.map((item, index) => <motion.article key={item.title} {...reveal(index * .08)}><span>{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.description}</p></motion.article>)}</div>
    </div></section>

    <AiPulseWhySection
      eyebrow="Why MyCloudPulse"
      title={content.why.title}
      description={content.why.description}
      items={content.why.items}
      headingId="integration-why-title"
    />

    <section className={`${base.section} ${styles.industries}`} aria-labelledby="integration-industries-title"><div className="wrap">
      <motion.header className={styles.sectionHead} {...reveal()}><span className={base.eyebrow}>Industry-ready integrations</span><h2 id="integration-industries-title">{content.industries.title}</h2><p>{content.industries.description}</p></motion.header>
      <div className={styles.industryGrid}>{content.industries.items.map((item, index) => <motion.article className={styles.industryCard} key={item.name} {...reveal((index % 3) * .07)}>
        <div className={styles.cardTop}><Icon className={styles.industryIcon}>{industryIcons[item.name]}</Icon><span>{String(index + 1).padStart(2, '0')}</span></div><h3>{item.name}</h3><p>{item.description}</p>
      </motion.article>)}</div>
    </div></section>

    <section className={`${base.section} ${styles.comparison}`} aria-labelledby="integration-comparison-title"><div className="wrap">
      <motion.header className={styles.sectionHead} {...reveal()}><span className={base.eyebrow}>Choose the right path</span><h2 id="integration-comparison-title">{content.comparison.title}</h2></motion.header>
      <motion.div className={styles.comparisonTable} role="table" aria-label={content.comparison.title} {...reveal(.06)}>
        <div className={`${styles.comparisonRow} ${styles.comparisonHeader}`} role="row"><strong role="columnheader">Aspect</strong><strong role="columnheader">AI Integration</strong><strong role="columnheader">AI Development</strong></div>
        {content.comparison.rows.map((row) => <div className={styles.comparisonRow} role="row" key={row.aspect}><strong role="rowheader">{row.aspect}</strong><span role="cell" data-label="AI Integration">{row.integration}</span><span role="cell" data-label="AI Development">{row.development}</span></div>)}
      </motion.div>
    </div></section>

    <AiTestimonialsCarousel compactSpacing hideRatingSummary centerHeader flatCards />
    <LifeAt title="Life @ MyCloudpulse" />
  </div>;
}
