'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AiAgentIndustriesSection } from '@/components/pulse-ai/AiAgentIndustriesSection';
import { AiPulseCardsSection } from '@/components/pulse-ai/AiPulseCardsSection';
import { AiPulseCtaSection } from '@/components/pulse-ai/AiPulseCtaSection';
import { AiPulseFaqSection } from '@/components/pulse-ai/AiPulseFaqSection';
import { AiPulseOverviewSection } from '@/components/pulse-ai/AiPulseOverviewSection';
import { AiPulseProcessSection } from '@/components/pulse-ai/AiPulseProcessSection';
import { AiPulseTechStackSection } from '@/components/pulse-ai/AiPulseTechStackSection';
import { AiPulseWhySection } from '@/components/pulse-ai/AiPulseWhySection';
import { AiServiceReferenceHero } from '@/components/AiServiceReferenceHero';
import { AiTestimonialsCarousel } from '@/components/AiTestimonialsCarousel';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { LifeAt } from '@/components/LifeAt';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { generativeAiPage as content } from '@/data/pulse-ai/generativeAiPage';
import base from './AiChatbotDevelopmentPage.module.scss';
import styles from './GenerativeAiPage.module.scss';

const icons: ReactNode[] = [
  <><path d="M5 5h14v11H9l-4 4V5Z"/><path d="M9 9h6m-6 3h4"/></>,
  <><path d="M7 3h8l4 4v14H7V3Z"/><path d="M15 3v5h4M10 12h6m-6 4h6"/></>,
  <><path d="m12 2 1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
  <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1"/><path d="m3 17 5-5 4 3 3-3 6 6"/></>,
  <><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M2 8h20m-11 4-3 3 3 3m4-6 3 3-3 3"/></>,
  <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6h4a4 4 0 0 1 4 4v4M6 10v4a4 4 0 0 0 4 4h4"/></>,
  <><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4M4.9 4.9l2.8 2.8m8.6 8.6 2.8 2.8m0-14.2-2.8 2.8m-8.6 8.6-2.8 2.8"/></>,
  <><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></>,
  <><path d="M6 18a4 4 0 0 1-.5-8A7 7 0 0 1 19 12a3 3 0 0 1-1 6Z"/><path d="M9 15h6m-3-3v6"/></>,
  <><path d="M4 20V10h4v10m4 0V4h4v16m4 0v-7h3v7M2 20h21"/></>,
];

const iconIndexByTitle: Record<string, number> = {
  'AI Chatbots and Virtual Assistants': 0,
  'AI Content Generation Platforms': 1,
  'AI Copilots and Productivity Tools': 2,
  'Image and Media Generation Systems': 3,
  'Code Generation Systems': 4,
  'Generative AI for Business Automation': 5,
  'Content Automation': 1,
  'Productivity Enhancement': 6,
  'Personalized Experiences': 0,
  'Faster Product Development': 4,
  'Cost Reduction': 9,
  'Innovation Opportunities': 2,
  'Intelligent Content Creation': 1,
  'AI-Powered Assistants': 0,
  'Automation of Creative Workflows': 5,
  'Personalized Customer Interactions': 0,
  'Rapid Innovation': 2,
  'Scalable AI Solutions': 9,
  'Natural Language Understanding': 0,
  'Context Awareness': 5,
  'Multimodal Capabilities': 3,
  'Custom Knowledge Integration': 7,
  Personalization: 2,
  Scalability: 9,
  'Generative AI Expertise': 2,
  'Custom AI Solutions': 4,
  'Enterprise-Grade Infrastructure': 8,
  'End-to-End Development': 5,
  'Faster Time to Market': 4,
  'Continuous Optimization': 6,
  'AI Frameworks': 4,
  'Large Language Models': 0,
  'Image Generation Models': 3,
  'Vector Databases': 7,
  'Cloud Platforms': 8,
  'MLOps Tools': 6,
};

function LineIcon({ index = 0, title, className = styles.icon }: { index?: number; title?: string; className?: string }) {
  const iconIndex = title ? (iconIndexByTitle[title] ?? index) : index;
  return <span className={className} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icons[iconIndex % icons.length]}</svg></span>;
}

export function GenerativeAiPage() {
  const reduce = useReducedMotion();
  const reveal = (delay = 0, x = 0) => ({
    initial: reduce ? false as const : { opacity: 0, x, y: x ? 0 : 22 },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: { duration: 0.55, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  });

  return <div className={`${base.page} ${styles.page}`}>
    <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: content.hero.title, path: '/generative-ai-development' }])} />
    <JsonLd data={serviceJsonLd(content.hero.title, content.hero.description, `${SITE_URL}/generative-ai-development`)} />
    <JsonLd data={faqJsonLd(content.faqs.map(({ question, answer }) => ({ q: question, a: answer })))} />

    <AiServiceReferenceHero
      title={content.hero.title}
      description={content.hero.description}
      cta={content.hero.cta}
      headingId="generative-ai-development-hero-title"
      backgroundImage="/images/pulseAi/generative-ai-development/banner.webp"
    />

    <ClientLogosMarquee />

    <AiPulseOverviewSection
      eyebrow="Generative AI foundation"
      title={content.overview.title}
      paragraphs={content.overview.paragraphs}
      visual={{
        src: '/images/pulseAi/generative-ai-development/hero.webp',
        alt: 'Generative AI assistant connected to enterprise knowledge and applications',
        width: 1600,
        height: 900,
      }}
      headingId="genai-overview-title"
    />

    <AiPulseCardsSection
      eyebrow="Advanced capabilities"
      title={content.services.title}
      description={content.services.description}
      items={content.services.items}
      headingId="genai-services-title"
      maxItems={6}
    />

    <AiAgentIndustriesSection
      eyebrow="Industry impact"
      title={content.industries.title}
      description={content.industries.description}
      items={content.industries.items}
      headingId="genai-industries-title"
      showNumbers={false}
      alignTitleWithIcon
    />

    <section className={`${base.section} ${styles.reasons}`} aria-labelledby="genai-reasons-title">
      <div className="wrap">
        <motion.div className={base.sectionHead} {...reveal()}><span className={base.eyebrow}>Business opportunity</span><h2 id="genai-reasons-title">{content.reasons.title}</h2><p>{content.reasons.description}</p></motion.div>
        <div className={base.whyGrid}>{content.reasons.items.map((item, index) => <motion.article className={styles.valueCard} key={item.title} {...reveal((index % 3) * .07)}><div className={styles.cardHeading}><LineIcon index={index + 1} title={item.title}/><h3>{item.title}</h3></div><p>{item.description}</p></motion.article>)}</div>
      </div>
    </section>

    <section className={`${base.section} ${styles.benefits}`} aria-labelledby="genai-benefits-title">
      <div className="wrap">
        <motion.div className={`${base.sectionHead} ${styles.benefitHead}`} {...reveal()}><span className={base.eyebrow}>Measurable outcomes</span><h2 id="genai-benefits-title">{content.benefits.title}</h2><p>{content.benefits.description}</p><a className="btn" href="#contact">Get Started <CtaArrowIcon /></a></motion.div>
        <div className={styles.benefitGrid}>{content.benefits.items.map((item, index) => <motion.article className={styles.benefitCard} key={item.title} {...reveal((index % 3) * .07)}><div className={styles.cardHeading}><LineIcon index={index + 2} title={item.title} className={styles.benefitIcon}/><h3>{item.title}</h3></div><p>{item.description}</p></motion.article>)}</div>
      </div>
    </section>

    <section className={`${base.section} ${styles.features}`} aria-labelledby="genai-features-title">
      <div className="wrap">
        <motion.div className={base.sectionHead} {...reveal()}><span className={base.eyebrow}>Built for real use</span><h2 id="genai-features-title">{content.features.title}</h2><p>{content.features.description}</p></motion.div>
        <div className={styles.featureGrid}>{content.features.items.map((item, index) => <motion.article key={item.title} {...reveal((index % 3) * .07)}><div className={styles.cardHeading}><LineIcon index={index} title={item.title}/><h3>{item.title}</h3></div><p>{item.description}</p></motion.article>)}</div>
      </div>
    </section>

    <AiPulseProcessSection eyebrow="Transparent delivery" title={content.process.title} description={content.process.description} items={content.process.items} headingId="genai-process-title" />

    <AiPulseWhySection
      eyebrow="Why MyCloudPulse"
      title={content.why.title}
      description={content.why.paragraphs.join(' ')}
      items={content.why.items}
      headingId="genai-why-title"
    />

    <AiPulseTechStackSection
      eyebrow="Technical ecosystem"
      title={content.technologies.title}
      description={content.technologies.description}
      items={content.technologies.groups.map((group) => ({ title: group.title, description: group.items.join(', ') }))}
      headingId="genai-tech-title"
    />

    <AiPulseFaqSection
      items={content.faqs}
      headingId="genai-faq-title"
    />

    <AiPulseCtaSection
      title={content.conclusion.title}
      paragraphs={content.conclusion.paragraphs}
      cta="Schedule a Consultation"
      headingId="genai-conclusion-title"
      backgroundImage="/images/pulseAi/generative-ai-development/hero.webp"
    />

    <AiTestimonialsCarousel compactSpacing hideRatingSummary centerHeader flatCards />
    <LifeAt title="Life @ MyCloudpulse" />
  </div>;
}
