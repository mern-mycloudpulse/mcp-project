'use client';

import { lazy, type ReactNode } from 'react';
import { datingTestimonials, foodDeliveryTestimonials, type Testimonial } from '@/data/testimonials';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { ContactForm } from '@/components/ContactForm';
import { LazyMount } from '@/components/LazyMount';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { ServiceHero } from '@/components/ServiceHero';
import { datingBenefitImages } from '@/data/industries/datingBenefitImages';
import { foodBenefitIcons } from '@/components/industries/food-delivery/FoodBenefitIcons';
import datingBoard from '@/components/industries/dating/DatingStakeholder.module.scss';
import foodBoard from '@/components/industries/food-delivery/FoodStakeholder.module.scss';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import { IndustryReveal } from './IndustryReveal';
import styles from './IndustryExperiencePage.module.scss';

const IndustryProcessSection = lazy(() => import('./IndustryProcessSection').then(({ IndustryProcessSection }) => ({ default: IndustryProcessSection })));
const IndustryWhyChooseSection = lazy(() => import('./IndustryWhyChooseSection').then(({ IndustryWhyChooseSection }) => ({ default: IndustryWhyChooseSection })));
const IndustryAudienceSection = lazy(() => import('./IndustryAudienceSection').then(({ IndustryAudienceSection }) => ({ default: IndustryAudienceSection })));
const DatingServicesCta = lazy(() => import('@/components/industries/dating/DatingServicesCta').then(({ DatingServicesCta }) => ({ default: DatingServicesCta })));
const OttServicesCta = lazy(() => import('@/components/industries/ott/OttServicesCta').then(({ OttServicesCta }) => ({ default: OttServicesCta })));
const FoodServicesCta = lazy(() => import('@/components/industries/food-delivery/FoodServicesCta').then(({ FoodServicesCta }) => ({ default: FoodServicesCta })));
const IndustryServiceSection = lazy(() => import('./IndustryServiceSection').then(({ IndustryServiceSection }) => ({ default: IndustryServiceSection })));
const IndustryIntroSection = lazy(() => import('./IndustryIntroSection').then(({ IndustryIntroSection }) => ({ default: IndustryIntroSection })));
const IndustrySolutionsSection = lazy(() => import('./IndustrySolutionsSection').then(({ IndustrySolutionsSection }) => ({ default: IndustrySolutionsSection })));
const IndustryFeaturesSection = lazy(() => import('./IndustryFeaturesSection').then(({ IndustryFeaturesSection }) => ({ default: IndustryFeaturesSection })));
const IndustryHireDevelopersSection = lazy(() => import('./IndustryHireDevelopersSection').then(({ IndustryHireDevelopersSection }) => ({ default: IndustryHireDevelopersSection })));
const IndustryBackgroundCta = lazy(() => import('./IndustryBackgroundCta').then(({ IndustryBackgroundCta }) => ({ default: IndustryBackgroundCta })));
const IndustryServicesCta = lazy(() => import('./IndustryServicesCta').then(({ IndustryServicesCta }) => ({ default: IndustryServicesCta })));
const IndustryStakeholderBoard = lazy(() => import('./IndustryStakeholderBoard').then(({ IndustryStakeholderBoard }) => ({ default: IndustryStakeholderBoard })));
const CompanyBadges = lazy(() => import('@/components/CompanyBadges').then(({ CompanyBadges }) => ({ default: CompanyBadges })));
const AiTestimonialsCarousel = lazy(() => import('@/components/AiTestimonialsCarousel').then(({ AiTestimonialsCarousel }) => ({ default: AiTestimonialsCarousel })));
const FoodStakeholder = lazy(() => import('@/components/industries/food-delivery/FoodStakeholder').then(({ FoodStakeholder }) => ({ default: FoodStakeholder })));
const IndustryAiFeaturesSection = lazy(() => import('./IndustryAiFeaturesSection').then(({ IndustryAiFeaturesSection }) => ({ default: IndustryAiFeaturesSection })));
const IndustryTechStack = lazy(() => import('./IndustryTechStack').then(({ IndustryTechStack }) => ({ default: IndustryTechStack })));
const RelatedIndustryPortfolioSection = lazy(() => import('./RelatedIndustryPortfolioSection').then(({ RelatedIndustryPortfolioSection }) => ({ default: RelatedIndustryPortfolioSection })));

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
        revealOnLoad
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

      <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <IndustryIntroSection id={id} content={content} eyebrow={experienceEyebrow(content)} />
      </LazyMount>

      <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
        {afterIntro ?? <RelatedIndustryPortfolioSection slug={content.slug} />}
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={560}>
        <IndustryServiceSection content={content} id={id} />
      </LazyMount>

      {dating ? (
        <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={420}>
          <section className={`${styles.ctaBand} ${styles.datingServicesCtaBand}`} aria-labelledby="dating-services-cta-title">
            <div className="wrap"><DatingServicesCta /></div>
          </section>
        </LazyMount>
      ) : null}
      {ott ? (
        <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={420}>
          <section className={`${styles.ctaBand} ${styles.datingServicesCtaBand}`} aria-labelledby="ott-services-cta-title">
            <div className="wrap"><OttServicesCta /></div>
          </section>
        </LazyMount>
      ) : null}
      {food ? (
        <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={420}>
          <section className={`${styles.ctaBand} ${styles.foodServicesCtaBand}`} aria-labelledby="food-services-cta-title">
            <div className="wrap"><FoodServicesCta /></div>
          </section>
        </LazyMount>
      ) : null}
      {content.servicesCta ? (
        <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={420}>
          <section className={`${styles.ctaBand} ${styles.datingServicesCtaBand}`} aria-labelledby={`${id}-services-cta-title`}>
            <div className="wrap"><IndustryBackgroundCta titleId={`${id}-services-cta-title`} {...content.servicesCta} /></div>
          </section>
        </LazyMount>
      ) : null}
      {food || dating || ott || content.servicesCta ? null : (
        <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={420}>
          <section className={`${styles.ctaBand}`} aria-labelledby={ctaTitleId(content.slug)}>
            <div className="wrap"><IndustryServicesCta content={content} /></div>
          </section>
        </LazyMount>
      )}

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={520}>
        <IndustrySolutionsSection id={id} solutions={content.solutions} compactBottom={food} />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={560}>
        <IndustryAiFeaturesSection id={id} features={content.customer} compact={food} />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={560}>
        <section className={`${styles.section} ${styles.sectionShowcase} ${boardClass}${food ? ` ${styles.sectionCompactTop} ${styles.sectionCompactBottom}` : ''}`} aria-labelledby={`${id}-stakeholder-title`}>
          <div className="wrap">
            <div className={styles.sectionHead}>
              <h2 id={`${id}-stakeholder-title`}>{content.stakeholders.title}</h2>
              <p>{content.stakeholders.description}</p>
            </div>
            <ExperienceStakeholder content={content} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={560}>
        <IndustryFeaturesSection id={id} features={content.features} icons={benefitIcons} compactTop={food} />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={480}>
        <IndustryHireDevelopersSection id={id} content={content.security} />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="tech" />} minHeight={420}>
        <section className={`${styles.section} ${styles.sectionShowcase} ${styles.stackSection} ${styles.stackCompact}`} aria-labelledby={`${id}-stack-title`}>
          <div className="wrap">
            <div className={styles.sectionHead}>
              <h2 id={`${id}-stack-title`}>{content.stack.title}</h2>
              <p>{content.stack.description}</p>
            </div>
            <IndustryTechStack groups={content.stack.groups} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <IndustryProcessSection id={id} process={content.process} />
      </LazyMount>

      {food ? <div className={styles.foodProcessSeparator} aria-hidden="true" /> : null}

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={480}>
        <IndustryAudienceSection
          id={id}
          audiences={content.audiences}
          compactBottom={food}
          useContactModal={food}
          additionalCta={food ? '' : undefined}
        />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={480}>
        <IndustryWhyChooseSection id={id} why={content.why} compactTop={food} />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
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
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="partners" />} minHeight={280}>
        <CompanyBadges />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={480}>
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
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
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
      </LazyMount>
    </div>
  );
}
