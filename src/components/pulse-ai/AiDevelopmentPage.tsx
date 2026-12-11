import { ServiceHero } from '@/components/ServiceHero';
import { AiSolutionsCarousel } from '@/components/pulse-ai/AiSolutionsCarousel';
import { AiServicesGrid } from '@/components/pulse-ai/AiServicesGrid';
import { AiBenefitsSection } from '@/components/pulse-ai/AiBenefitsSection';
import { AiDevelopmentServicesSection } from '@/components/AiDevelopmentServicesSection';
import { AiTestimonialsCarousel } from '@/components/AiTestimonialsCarousel';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { IndustriesServe } from '@/components/IndustriesServe';
import { LazyMount } from '@/components/LazyMount';
import { LifeAt } from '@/components/LifeAt';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { aiConsultingPage as content } from '@/data/pulse-ai/aiConsultingPage';
import styles from '@/components/AiDevelopmentPage.module.scss';

export function AiDevelopmentPage() {
  return <div className={styles.page}>
    <JsonLd data={breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: content.hero.title, path: '/ai-development' },
    ])} />
    <JsonLd data={serviceJsonLd(content.hero.title, content.hero.description, `${SITE_URL}/ai-development`)} />

    <ServiceHero
      title={content.hero.title}
      description={content.hero.description}
      headingId="ai-hero-title"
      posterImage="/images/pulseAi/ai-development/ai-consulting-hero-banner.webp"
      backgroundImage="/images/pulseAi/ai-development/ai-consulting-hero-banner.webp"
      backgroundPosition="center"
      overlayGradient="linear-gradient(270deg, rgba(7, 20, 40, .16) 4%, rgba(8, 22, 43, .84) 51%, #08162b 94%)"
      primaryCta={{ label: content.hero.cta, action: 'contact-popup' }}
      unoptimizedImage
    />

    <ClientLogosMarquee />

    <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
      <section className={styles.section} aria-labelledby="ai-services-title">
        <div className="wrap">
          <div className={styles.sectionHead}><h2 id="ai-services-title">{content.services.title}</h2><p>{content.services.description}</p></div>
          <AiServicesGrid />
        </div>
      </section>
    </LazyMount>

    <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={520}>
      <AiBenefitsSection imageSrc="/images/pulseAi/ai-development/ai-consulting-hero-banner.webp" />
    </LazyMount>

    <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
      <IndustriesServe className={styles.industries} title={content.industries.title} lead={content.industries.description} items={content.industries.items} showViewAll={false} />
    </LazyMount>

    <LazyMount rootMargin="320px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
      <AiDevelopmentServicesSection
        title="AI Development Services"
        ariaLabel="AI development services"
      />
    </LazyMount>

    <LazyMount rootMargin="420px 0px" fallback={<SectionSkeleton />} minHeight={420}>
      <AiSolutionsCarousel />
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
      <AiTestimonialsCarousel compactSpacing hideRatingSummary centerHeader flatCards />
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
      <LifeAt title="Life @ MyCloudpulse" />
    </LazyMount>
  </div>;
}
