'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ServiceHero } from '@/components/ServiceHero';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { ServiceIcon } from '@/components/ServiceIcons';
import { CaseStudyFaq } from '@/components/portfolio/CaseStudyFaq';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import {
  servicesCategoryCtaImage,
  servicesCategoryCtaImageAlt,
} from '@/data/services/servicesCategoryCta';
import { servicesMainPage as page } from '@/data/services/servicesMainPage';
import styles from './ServicesPage.module.scss';

function pad(index: number) {
  return String(index + 1).padStart(2, '0');
}

export function ServicesPage() {
  return (
    <div className={styles.page}>
      <ServiceHero
        className={styles.serviceHero}
        title={page.hero.title}
        description={page.hero.description}
        primaryCta={{ ...page.hero.cta, action: 'contact-popup' }}
        headingId="services-hero-title"
        contentWidth="700px"
        videoSrc="/images/about/service-menu-video.mp4"
        posterImage="/images/pulseAi/ai-development/ai-consulting-hero-banner.webp"
        backgroundImage="/images/pulseAi/ai-development/ai-consulting-hero-banner.webp"
        backgroundPosition="center"
        overlayGradient="linear-gradient(270deg, rgba(7, 20, 40, .16) 4%, rgba(8, 22, 43, .84) 51%, #08162b 94%)"
        unoptimizedImage
        progressiveVideo
        revealOnLoad
      />

      <ClientLogosMarquee />

      <section className={`${styles.section} ${styles.overview}`} aria-labelledby="services-overview-title">
        <div className={`wrap ${styles.split}`}>
          <div className={styles.splitCopy}>
            <h2 id="services-overview-title">{page.overview.title}</h2>
            <p>{page.overview.text}</p>
          </div>
          <figure className={styles.splitMedia}>
            <div className={styles.splitFrame}>
              <Image
                src="/images/team-engineering.webp"
                alt="Software team reviewing architecture and product delivery plans"
                width={720}
                height={560}
                sizes="(max-width: 980px) 100vw, 560px"
                unoptimized
                loading="lazy"
              />
            </div>
          </figure>
        </div>
      </section>

      <section
        id="service-catalog"
        className={`${styles.section} ${styles.catalog}`}
        aria-labelledby="services-catalog-title"
      >
        <div className="wrap">
          <header className={styles.sectionHead}>
            <h2 id="services-catalog-title">What we build and run</h2>
            <p>Nine focused practices — open any to see how we approach that work.</p>
          </header>
          <ul className={styles.serviceGrid}>
            {page.services.map((service, index) => (
              <li key={service.id} style={{ '--i': index } as CSSProperties}>
                <Link href={service.href} className={styles.serviceCard}>
                  <span className={styles.serviceIcon}>
                    <ServiceIcon name={service.id} />
                  </span>
                  <span className={styles.serviceIndex} aria-hidden="true">
                    {pad(index)}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className={styles.serviceLink}>
                    Explore <CtaArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.process}`} aria-labelledby="services-process-title">
        <div className="wrap">
          <header className={styles.sectionHead}>
            <h2 id="services-process-title">{page.process.title}</h2>
            <p>{page.process.text}</p>
          </header>
          <ol className={styles.processGrid}>
            {page.process.steps.map((step, index) => (
              <li key={step.title} style={{ '--i': index } as CSSProperties}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {pad(index)}
                </span>
                <ServiceIcon name={step.title} className={styles.stepIcon} />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.why}`} aria-labelledby="services-why-title">
        <div className={`wrap ${styles.whyLayout}`}>
          <div className={styles.whyIntro}>
            <h2 id="services-why-title">{page.why.title}</h2>
            <p>{page.why.text}</p>
          </div>
          <ul className={styles.whyGrid}>
            {page.why.points.map((point, index) => (
              <li key={point.title} style={{ '--i': index } as CSSProperties}>
                <ServiceIcon name={point.title} className={styles.whyIcon} />
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.engagement}`} aria-labelledby="services-engage-title">
        <div className="wrap">
          <header className={styles.sectionHead}>
            <h2 id="services-engage-title">{page.engagement.title}</h2>
            <p>{page.engagement.text}</p>
          </header>
          <ul className={styles.engageGrid}>
            {page.engagement.models.map((model, index) => (
              <li key={model.title} style={{ '--i': index } as CSSProperties}>
                <ServiceIcon name={model.title} className={styles.engageIcon} />
                <h3>{model.title}</h3>
                <p>{model.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CaseStudyFaq
        id="services-faq"
        title={page.faqs.title}
        description="Straight answers on scope, collaboration, and how engagements usually start."
        items={page.faqs.items}
        defaultOpenIndex={0}
      />

      <CaseStudyIndustryCta
        id="services-close"
        titleId="services-cta-title"
        eyebrow={page.cta.eyebrow}
        title={page.cta.title}
        description={page.cta.description}
        buttonLabel={page.cta.buttonLabel}
        image={servicesCategoryCtaImage}
        imageAlt={servicesCategoryCtaImageAlt}
      />
    </div>
  );
}
