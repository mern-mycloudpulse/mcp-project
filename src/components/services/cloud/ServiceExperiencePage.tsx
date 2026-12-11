'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { AiDevelopmentServicesSection } from '@/components/AiDevelopmentServicesSection';
import { AiServiceReferenceHero } from '@/components/AiServiceReferenceHero';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { IndustryTechStack } from '@/components/industries/shared/IndustryTechStack';
import { LazyMount } from '@/components/LazyMount';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import type { ServiceExperiencePageData, ServiceFeature } from '@/data/services/cloudServicesPage';
import { servicesCategoryCtaImage, servicesCategoryCtaImageAlt } from '@/data/services/servicesCategoryCta';
import styles from '@/components/services/shared/ServiceExperiencePage.module.scss';

function ServiceIcon({ index }: { index: number }) {
  const icons = [
    <g key="cloud"><path d="M6.5 18h10.8a3.7 3.7 0 0 0 .4-7.4A6 6 0 0 0 6.2 9a4.5 4.5 0 0 0 .3 9Z" /><path d="M9 14h6M12 11v6" /></g>,
    <g key="layers"><path d="m4 8 8-4 8 4-8 4-8-4Z" /><path d="m4 12 8 4 8-4M4 16l8 4 8-4" /></g>,
    <g key="shield"><path d="M12 3 5 6v5c0 4.8 3 8 7 10 4-2 7-5.2 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></g>,
    <g key="network"><circle cx="6" cy="6" r="2" /><circle cx="18" cy="7" r="2" /><circle cx="12" cy="18" r="2" /><path d="m8 7 8 0M7.5 8l3.5 8M16.5 9 13 16" /></g>,
    <g key="chart"><path d="M5 20V10M12 20V4M19 20v-7" /><path d="M3 20h18" /></g>,
    <g key="code"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" /></g>,
  ];
  return <svg viewBox="0 0 24 24" aria-hidden="true">{icons[index % icons.length]}</svg>;
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .14 }} transition={{ duration: .52, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

function Heading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return <div className={`${styles.heading} ${center ? styles.center : ''}`}><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function FeatureGrid({ items, compact = false }: { items: ServiceFeature[]; compact?: boolean }) {
  return <div className={`${styles.featureGrid} ${compact ? styles.compactGrid : ''}`}>{items.map((item, index) => <Reveal key={item.title} delay={(index % 3) * .06}><article className={styles.featureCard}><div className={styles.icon}><ServiceIcon index={index} /></div><h3>{item.title}</h3><p>{item.text}</p></article></Reveal>)}</div>;
}

export function ServiceExperiencePage({ page }: { page: ServiceExperiencePageData }) {
  return <main className={styles.page}>
    <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: page.hero.title, path: `/${page.slug}` }])} />
    <JsonLd data={serviceJsonLd(page.hero.title, page.hero.description, `${SITE_URL}/${page.slug}`)} />
    <JsonLd data={faqJsonLd(page.faqs)} />

    <AiServiceReferenceHero title={page.hero.title} description={page.hero.description} cta={page.hero.cta} headingId={`${page.slug}-hero-title`} backgroundImage={page.hero.image} backgroundPosition={page.hero.imagePosition} />
    <ClientLogosMarquee />

    <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton />} minHeight={520}>
      <section className={styles.section}><div className={`${styles.container} ${styles.overview}`}>
        <Reveal className={styles.overviewCopy}><span className={styles.eyebrow}>{page.introduction.eyebrow}</span><h2>{page.introduction.title}</h2>{page.introduction.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</Reveal>
        <Reveal className={styles.overviewMedia} delay={.08}><figure><Image src={page.introduction.image} alt={page.introduction.imageAlt} width={1792} height={1024} sizes="(max-width: 900px) 92vw, 50vw" unoptimized loading="lazy" /></figure></Reveal>
      </div></section>
    </LazyMount>

    <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
      <section className={`${styles.section} ${styles.blueWash}`}><div className={styles.container}><Heading eyebrow="Core capabilities" title="Core Cloud Services and Capabilities" /><FeatureGrid items={page.capabilities} /></div></section>
    </LazyMount>

    <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
      <section className={styles.section}><div className={styles.container}><Heading eyebrow="Built around your goals" title="Cloud Solutions for Different Business Needs" /><FeatureGrid items={page.solutions} compact /></div></section>
    </LazyMount>

    <LazyMount rootMargin="280px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
      <AiDevelopmentServicesSection title="Industries We Serve" description="Cloud environments designed around industry-specific applications, operations, data, and growth requirements." items={page.industries.map((item) => ({ title: item.title, image: item.image, description: item.text }))} headingId={`${page.slug}-industries-title`} ariaLabel="Industries served by our cloud services" columns={4} showNumbers={false} />
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
      <section className={`${styles.section} ${styles.darkSection}`}><div className={styles.container}><Heading eyebrow="Secure by design" title="Security, Compliance & Quality" /><FeatureGrid items={page.security} compact /></div></section>
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
      <section className={`${styles.section} ${styles.blueWash}`}><div className={styles.container}><Heading eyebrow="Why MyCloudPulse" title="Why Choose MyCloudPulse for Cloud Services?" /><FeatureGrid items={page.reasons} compact /></div></section>
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="tech" />} minHeight={520}>
      <section className={styles.section}>
        <div className={styles.container}>
          <Heading
            eyebrow="Technology ecosystem"
            title="Technologies & Tech Stack"
            text="We select cloud technologies by category based on architecture, security, performance, and operational needs."
          />
          <IndustryTechStack
            groups={page.technologies.map((group) => ({
              label: group.title,
              items: group.items.map((name) => ({ name })),
            }))}
          />
          {page.technologyNote && <p className={styles.techNote}>{page.technologyNote}</p>}
        </div>
      </section>
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
      <section className={`${styles.section} ${styles.soft}`}><div className={styles.container}><Heading eyebrow="Future-ready cloud" title="Advanced & Emerging Technologies" /><FeatureGrid items={page.advanced} compact /></div></section>
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={520}>
      <section className={styles.section}><div className={styles.container}><Heading eyebrow="A clear path to production" title="Our Cloud Services Process" text="A structured seven-stage delivery process from discovery and architecture through launch, support, and continuous optimization." /><div className={styles.processGrid}>{page.process.map((step, index) => <Reveal key={step.title} delay={(index % 4) * .05}><article className={styles.processCard}><span>{String(index + 1).padStart(2, '0')}</span><div className={styles.icon}><ServiceIcon index={index} /></div><h3>{step.title}</h3><p>{step.text}</p></article></Reveal>)}</div></div></section>
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={480}>
      <section className={styles.faq} aria-labelledby={`${page.slug}-faq-title`}>
        <div className={styles.container}>
          <div className={styles.faqGrid}>
            <div className={styles.faqHead}>
              <h2 id={`${page.slug}-faq-title`}>What to know before starting</h2>
            </div>
            <div className={styles.faqList}>
              {page.faqs.map((faq) => (
                <details key={faq.q} name={`${page.slug}-faq`}>
                  <summary><h3>{faq.q}</h3><span aria-hidden="true">+</span></summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
      <CaseStudyIndustryCta
        id={`${page.slug}-cta`}
        titleId={`${page.slug}-cta-title`}
        eyebrow={page.finalCta.eyebrow || "Ready for what's next?"}
        title={page.finalCta.title}
        description={page.finalCta.text}
        buttonLabel={page.finalCta.label}
        image={servicesCategoryCtaImage}
        imageAlt={servicesCategoryCtaImageAlt}
      />
    </LazyMount>
  </main>;
}

