'use client';

import { type ReactNode } from 'react';
import { datingTestimonials, foodDeliveryTestimonials, type Testimonial } from '@/data/testimonials';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { ContactForm } from '@/components/ContactForm';
import { ServiceHero } from '@/components/ServiceHero';
import { datingBenefitImages } from '@/data/industries/datingBenefitImages';
import { foodBenefitIcons } from '@/components/industries/food-delivery/FoodBenefitIcons';
import datingBoard from '@/components/industries/dating/DatingStakeholder.module.scss';
import foodBoard from '@/components/industries/food-delivery/FoodStakeholder.module.scss';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import { IndustryReveal } from './IndustryReveal';
import { IndustryProcessSection } from './IndustryProcessSection';
import { IndustryWhyChooseSection } from './IndustryWhyChooseSection';
import { IndustryAudienceSection } from './IndustryAudienceSection';
import { DatingServicesCta } from '@/components/industries/dating/DatingServicesCta';
import { OttServicesCta } from '@/components/industries/ott/OttServicesCta';
import { FoodServicesCta } from '@/components/industries/food-delivery/FoodServicesCta';
import { IndustryServiceSection } from './IndustryServiceSection';
import { IndustryIntroSection } from './IndustryIntroSection';
import { IndustrySolutionsSection } from './IndustrySolutionsSection';
import { IndustryFeaturesSection } from './IndustryFeaturesSection';
import { IndustryHireDevelopersSection } from './IndustryHireDevelopersSection';
import { IndustryBackgroundCta } from './IndustryBackgroundCta';
import { IndustryServicesCta } from './IndustryServicesCta';
import { IndustryStakeholderBoard } from './IndustryStakeholderBoard';
import { CompanyBadges } from '@/components/CompanyBadges';
import { AiTestimonialsCarousel } from '@/components/AiTestimonialsCarousel';
import { FoodStakeholder } from '@/components/industries/food-delivery/FoodStakeholder';
import { IndustryAiFeaturesSection } from './IndustryAiFeaturesSection';
import { IndustryTechStack } from './IndustryTechStack';
import { RelatedIndustryPortfolioSection } from './RelatedIndustryPortfolioSection';
import styles from './IndustryExperiencePage.module.scss';

const pageHighlights: Record<string, string[]> = {
  'dating-app-development': [
    'Tailored Dating Solution for All Businesses',
    'Android & iOS Dating App Development',
    'Leveraging Advanced Frameworks',
    'AI-Powered Matching',
    'Easy Onboarding',
  ],
  'food-delivery-app-development': [
    'Complete Ownership of Source Code',
    'Live Order Tracking',
    'Supports Multiple Restaurants',
    'Safe and Secure Payment Options',
    'Ongoing Support After Launch',
  ],
  'ott-app-development': [
    'VOD, Live, and Hybrid Streaming',
    'Android, iOS, Web & Smart TV',
    'Subscriptions, Ads, and PPV',
    'AI-Powered Recommendations',
    'Content Protection & DRM',
  ],
};

const pageEyebrows: Record<string, string> = {
  'dating-app-development': 'Dating app development',
  'food-delivery-app-development': 'Food delivery app development',
  'ott-app-development': 'OTT app development',
};

function experienceHighlights(content: IndustryPageData) {
  return content.heroHighlights ?? pageHighlights[content.slug] ?? content.features.items.slice(0, 5).map((item) => item.title);
}

function experienceEyebrow(content: IndustryPageData) {
  return pageEyebrows[content.slug] ?? `${content.menuLabel} development`;
}

function ExperienceStakeholder({ content }: { content: IndustryPageData }) {
  if (content.slug === 'food-delivery-app-development') return <FoodStakeholder content={content} />;
  return <IndustryStakeholderBoard content={content} />;
}

function ctaTitleId(slug: string) {
  if (slug === 'food-delivery-app-development') return 'food-services-cta-title';
  if (slug === 'dating-app-development') return 'dating-services-cta-title';
  if (slug === 'ott-app-development') return 'ott-services-cta-title';
  return `${slug}-services-cta-title`;
}

export function IndustryExperiencePageClient({ content, afterIntro, testimonials, avifHeroPoster }: {
  content: IndustryPageData;
  afterIntro?: ReactNode;
  testimonials?: Testimonial[];
  avifHeroPoster?: string;
}) {
  const id = content.slug.replace(/[^a-z0-9-]/g, '');
  const food = content.slug === 'food-delivery-app-development';
  const dating = content.slug === 'dating-app-development';
  const ott = content.slug === 'ott-app-development';
  const pageTestimonials = testimonials ?? (dating ? datingTestimonials : food ? foodDeliveryTestimonials : undefined);
  const benefitIcons = dating ? datingBenefitImages : food ? foodBenefitIcons : undefined;
  const boardClass = food ? foodBoard.band : datingBoard.featureBand;
  const formTitle = `Let's Discuss Your ${content.menuLabel} Project`;
  const formHint = content.heroFormHint ?? (food
    ? 'Tell us the restaurants, riders, and first release.'
    : dating
      ? 'Tell us the audience and the first version.'
      : ott
        ? 'Tell us the catalog, devices, and first version.'
        : `Tell us your ${content.menuLabel.toLowerCase()} goals and first release.`);
  const highlights = experienceHighlights(content);

  return (
    <div className={`${styles.page}${food ? ` ${styles.foodPage}` : ''}`} data-industry-page={id} data-layout="showcase" data-no-scroll-reveal>
      <IndustryReveal pageId={id} />
      <ServiceHero
        title={content.hero.title}
        description={content.hero.description}
        headingId={`${id}-hero-title`}
        posterImage={content.hero.image}
        avifPosterImage={avifHeroPoster}
        posterAlt={dating || food ? content.hero.imageAlt : undefined}
        backgroundPosition="78% center"
        overlayGradient="linear-gradient(100deg, #08162b 0%, rgba(8, 22, 43, .94) 42%, rgba(8, 22, 43, .78) 100%)"
        primaryCta={{ label: content.hero.cta, action: 'contact-popup' }}
        fitViewport
        tone="light"
        highlights={highlights}
        unoptimizedImage
        aside={(
          <div className={styles.heroFormCard}>
            <h2>{formTitle}</h2>
            <p>{formHint}</p>
            <ContactForm variant="hero" />
          </div>
        )}
      />
      <ClientLogosMarquee />

      <IndustryIntroSection id={id} content={content} eyebrow={experienceEyebrow(content)} />

      {afterIntro ?? <RelatedIndustryPortfolioSection slug={content.slug} />}

      <IndustryServiceSection content={content} id={id} />

      {dating ? (
        <section className={`${styles.ctaBand} ${styles.datingServicesCtaBand}`} aria-labelledby="dating-services-cta-title">
          <div className="wrap"><DatingServicesCta /></div>
        </section>
      ) : null}
      {ott ? (
        <section className={`${styles.ctaBand} ${styles.datingServicesCtaBand}`} aria-labelledby="ott-services-cta-title">
          <div className="wrap"><OttServicesCta /></div>
        </section>
      ) : null}
      {food ? (
        <section className={`${styles.ctaBand} ${styles.foodServicesCtaBand}`} aria-labelledby="food-services-cta-title">
          <div className="wrap"><FoodServicesCta /></div>
        </section>
      ) : null}
      {content.servicesCta ? (
        <section className={`${styles.ctaBand} ${styles.datingServicesCtaBand}`} aria-labelledby={`${id}-services-cta-title`}>
          <div className="wrap"><IndustryBackgroundCta titleId={`${id}-services-cta-title`} {...content.servicesCta} /></div>
        </section>
      ) : null}
      {food || dating || ott || content.servicesCta ? null : (
        <section className={`${styles.ctaBand}`} aria-labelledby={ctaTitleId(content.slug)}>
          <div className="wrap"><IndustryServicesCta content={content} /></div>
        </section>
      )}

      <IndustrySolutionsSection id={id} solutions={content.solutions} compactBottom={food} />

      <IndustryAiFeaturesSection id={id} features={content.customer} compact={food} />

      <section className={`${styles.section} ${styles.sectionShowcase} ${boardClass}${food ? ` ${styles.sectionCompactTop} ${styles.sectionCompactBottom}` : ''}`} aria-labelledby={`${id}-stakeholder-title`}>
        <div className="wrap">
          <div className={styles.sectionHead}>
            <h2 id={`${id}-stakeholder-title`}>{content.stakeholders.title}</h2>
            <p>{content.stakeholders.description}</p>
          </div>
          <ExperienceStakeholder content={content} />
        </div>
      </section>

      <IndustryFeaturesSection id={id} features={content.features} icons={benefitIcons} compactTop={food} />

      <IndustryHireDevelopersSection id={id} content={content.security} />

      <section className={`${styles.section} ${styles.sectionShowcase} ${styles.stackSection} ${styles.stackCompact}`} aria-labelledby={`${id}-stack-title`}>
        <div className="wrap">
          <div className={styles.sectionHead}>
            <h2 id={`${id}-stack-title`}>{content.stack.title}</h2>
            <p>{content.stack.description}</p>
          </div>
          <IndustryTechStack groups={content.stack.groups} />
        </div>
      </section>

      <IndustryProcessSection id={id} process={content.process} />

      {food ? <div className={styles.foodProcessSeparator} aria-hidden="true" /> : null}

      <IndustryAudienceSection
        id={id}
        audiences={content.audiences}
        compactBottom={food}
        useContactModal={food}
        additionalCta={food ? '' : undefined}
      />

      <IndustryWhyChooseSection id={id} why={content.why} compactTop={food} />

      <section className={`${styles.close} ${styles.closeCompact}`}>
        <div className="wrap">
          <IndustryBackgroundCta
            titleId={`${id}-close-title`}
            eyebrow={content.close.eyebrow ?? "Ready for what's next?"}
            title={content.close.title}
            description={content.close.paragraphs[0]}
            buttonLabel={content.close.primaryCta}
            image={content.close.image}
            imageAlt={content.close.imageAlt}
          />
        </div>
      </section>

      <CompanyBadges />

      <section className={`${styles.section} ${styles.sectionShowcase}${food ? ` ${styles.sectionCompactTop} ${styles.sectionCompactBottom}` : ''}`} aria-labelledby={`${id}-faq-title`}>
        <div className={`wrap ${styles.faqGrid}`}>
          <div><h2 id={`${id}-faq-title`}>Frequently Asked Questions</h2></div>
          <div className={styles.faqList}>
            {content.faqs.map((item) => (
              <details key={item.q} name={`${id}-faq`}>
                <summary><h3>{item.q}</h3><span aria-hidden="true">+</span></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AiTestimonialsCarousel
        compactSpacing
        hideRatingSummary
        centerHeader
        flatCards
        items={pageTestimonials}
        firstTestimonialTitles={!food && !pageTestimonials
          ? ['Mobile App Development', 'Mobile app development with Ironshield Capital Management LLP']
          : food && !pageTestimonials ? ['CloudPulse was an excellent partner.', 'Mobile App Development'] : undefined}
        lastTestimonialTitle={!food && !pageTestimonials ? 'Mobile application for digital wallet payments' : undefined}
      />
    </div>
  );
}
