import Image from 'next/image';
import { ContactPopupButton } from '@/components/ContactPopupButton';
import { ServiceHero } from '@/components/ServiceHero';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { LazyMount } from '@/components/LazyMount';
import { MenuIcon } from '@/components/MenuIcon';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { AiSolutionsCarousel } from '@/components/pulse-ai/AiSolutionsCarousel';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { LifeAt } from '@/components/LifeAt';
import { IndustryListCard } from '@/components/industries/IndustryListCard';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { industriesPage as content } from '@/data/industries/industriesPage';
import styles from './IndustriesPage.module.scss';

const { hero, intro, industries, technology, process, why, future, cta } = content;

function pad(index: number) {
  return String(index + 1).padStart(2, '0');
}

export function IndustriesPage() {
  return <div className={styles.page}>
    <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }])} />

    <ServiceHero
      title={hero.title}
      description={hero.description}
      headingId="industries-hero-title"
      videoSrc={hero.videoSrc}
      posterImage={hero.posterImage}
      backgroundImage={hero.posterImage}
      backgroundPosition="center"
      overlayGradient="linear-gradient(270deg, rgba(7, 20, 40, .16) 4%, rgba(8, 22, 43, .84) 51%, #08162b 94%)"
      primaryCta={{ label: hero.cta, action: 'contact-popup' }}
      unoptimizedImage
      progressiveVideo
    />

    <ClientLogosMarquee />

    <section className={`${styles.section} ${styles.intro}`} aria-labelledby="industries-intro-title">
      <div className={`wrap ${styles.splitRow}`}>
        <div className={styles.splitContent}>
          <h2 id="industries-intro-title">{intro.title}</h2>
          {intro.paragraphs.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className={styles.splitMedia}>
          <figure className={styles.splitFrame}>
            <Image
              src={intro.image}
              alt={intro.imageAlt}
              width={intro.imageWidth}
              height={intro.imageHeight}
              sizes="(max-width: 980px) 100vw, 640px"
              unoptimized
            />
          </figure>
        </div>
      </div>
    </section>

    <section id={industries.id} className={`${styles.section} ${styles.industries}`} aria-labelledby="industries-list-title">
      <div className="wrap">
        <div className={styles.sectionHead}>
          <h2 id="industries-list-title">{industries.title}</h2>
        </div>
        <div className={styles.industryGrid}>
          {industries.items.map((item, index) => (
            <LazyMount
              key={item.name}
              rootMargin="140px 0px"
              minHeight={280}
              fallback={(
                <article className={`${styles.industryCard} ${styles.industryCardLoading}`} aria-hidden="true">
                  <span className={styles.industryImageLoader}>
                    <span className={styles.industryImageSpinner} />
                  </span>
                </article>
              )}
            >
              <IndustryListCard
                name={item.name}
                description={item.description}
                image={item.image}
                icon={item.icon}
                href={item.href}
                cta={item.cta}
                priority={index < 2}
              />
            </LazyMount>
          ))}
        </div>
      </div>
    </section>

    <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
      <section className={`${styles.section} ${styles.technology}`} aria-labelledby="industries-tech-title">
        <div className={`wrap ${styles.techLayout}`}>
          <div className={styles.techIntro}>
            <h2 id="industries-tech-title">{technology.title}</h2>
            <p>{technology.description}</p>
            <h3 className={styles.techListTitle}>{technology.listTitle}</h3>
          </div>
          <ul className={styles.techGrid}>
            {technology.items.map((item) => (
              <li key={item.title}>
                <span className={styles.techIcon}><MenuIcon name={item.icon} /></span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </LazyMount>

    <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={640}>
      <section className={`${styles.section} ${styles.process}`} aria-labelledby="industries-process-title">
        <div className="wrap">
          <div className={`${styles.splitRow} ${styles.processHead}`}>
            <div className={styles.splitContent}>
              <h2 id="industries-process-title">{process.title}</h2>
              {process.paragraphs.map((text) => <p key={text}>{text}</p>)}
            </div>
            <div className={styles.splitMedia}>
              <figure className={styles.splitFrame}>
                <Image
                  src={process.image}
                  alt={process.imageAlt}
                  width={process.imageWidth}
                  height={process.imageHeight}
                  sizes="(max-width: 980px) 92vw, 640px"
                  unoptimized
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
          <ol className={styles.processGrid}>
            {process.steps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber}>{pad(index)}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </LazyMount>

    <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={560}>
      <section className={`${styles.section} ${styles.why}`} aria-labelledby="industries-why-title">
        <div className={`wrap ${styles.whyLayout}`}>
          <figure className={styles.whyMedia}>
            <Image src={why.image} alt={why.imageAlt} fill sizes="(max-width: 980px) 92vw, 42vw" unoptimized loading="lazy" />
          </figure>
          <div className={styles.whyContent}>
            <h2 id="industries-why-title">{why.title}</h2>
            {why.paragraphs.map((text) => <p key={text}>{text}</p>)}
            <div className={styles.whyGrid}>
              {why.items.map((item) => (
                <article key={item.title}>
                  <span className={styles.whyIcon}><MenuIcon name={item.icon} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </LazyMount>

    <LazyMount rootMargin="420px 0px" fallback={<SectionSkeleton />} minHeight={480}>
      <AiSolutionsCarousel />
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
      <section className={styles.future} aria-labelledby="industries-future-title">
        <Image className={styles.futureImage} src={future.image} alt="" fill sizes="100vw" unoptimized loading="lazy" />
        <div className={`wrap ${styles.futureInner}`}>
          <div className={styles.futurePanel}>
            <h2 id="industries-future-title">{future.title}</h2>
            {future.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </div>
        </div>
      </section>
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={320}>
      <section className={`${styles.section} ${styles.ctaSection}`} aria-labelledby="industries-cta-title">
        <div className="wrap">
          <div className={styles.ctaCard}>
            <div className={styles.ctaCopy}>
              <h2 id="industries-cta-title">{cta.title}</h2>
              {cta.paragraphs.map((text) => <p key={text}>{text}</p>)}
            </div>
            <div className={styles.ctaActions}>
              <ContactPopupButton className="btn">{cta.button} <span aria-hidden="true">→</span></ContactPopupButton>
              <p className={styles.ctaNote}>{cta.note}</p>
            </div>
          </div>
        </div>
      </section>
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
      <TestimonialsCarousel />
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
      <LifeAt title="Life @ MyCloudPulse" />
    </LazyMount>
  </div>;
}
