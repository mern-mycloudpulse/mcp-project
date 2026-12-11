'use client';

import { ContactPopupButton } from '@/components/ContactPopupButton';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';
import { aboutPage as page } from '@/data/about/aboutPage';
import { ServiceHero } from '@/components/ServiceHero';
import { MenuIcon } from '@/components/MenuIcon';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { LifeAt } from '@/components/LifeAt';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { aboutCategoryCtaImage, aboutCategoryCtaImageAlt } from '@/data/about/aboutCta';

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.65, delay: reduce ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function RevealSection({
  children,
  className = '',
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);

  return (
    <motion.section
      id={id}
      aria-labelledby={labelledBy}
      className={`${className}${inView ? ' is-in' : ''}`}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -6% 0px' }}
      onViewportEnter={() => setInView(true)}
      initial={false}
      animate={reduce || inView ? { opacity: 1 } : { opacity: 0.96 }}
    >
      {children}
    </motion.section>
  );
}

function SectionHead({
  id,
  eyebrow,
  title,
}: {
  id: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="hdd-sec-head ab-sec-head">
      <span className="hdd-sec-badge">{eyebrow}</span>
      <h2 id={id} className="hdd-sec-title">
        {title}
      </h2>
    </div>
  );
}

export function AboutCompanyPage() {
  const reduce = useReducedMotion();

  return (
    <div className="ab-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(page.faqs)} />

      <ServiceHero
        className="ab-svc-hero"
        headingId="about-hero-title"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.lead}
        backgroundImage={page.hero.image}
        posterImage={page.hero.image}
        backgroundPosition="72% center"
        contentWidth="720px"
        overlayGradient="linear-gradient(90deg, #071426 0%, rgba(8, 22, 43, 0.92) 34%, rgba(8, 22, 43, 0.42) 58%, rgba(8, 22, 43, 0.18) 100%)"
        primaryCta={{ label: page.hero.ctaPrimary.label, href: page.hero.ctaPrimary.href }}
        secondaryCta={{ label: page.hero.ctaSecondary.label, href: page.hero.ctaSecondary.href }}
        unoptimizedImage
      />

      <div className="hdd ab">
        <RevealSection className="hdd-block ab-partner" labelledBy="about-partner-title">
          <div className="wrap ab-partner-grid">
            <Reveal>
              <span className="hdd-sec-badge">{page.partner.eyebrow}</span>
              <h2 id="about-partner-title">{page.partner.title}</h2>
              {page.partner.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <ContactPopupButton className="hdd-btn hdd-btn--primary">
                {page.hero.ctaPrimary.label}
              </ContactPopupButton>
            </Reveal>
            <Reveal delay={0.08}>
              <figure className="ab-partner-media">
                <Image
                  src={page.partner.image}
                  alt={page.partner.imageAlt}
                  width={1405}
                  height={1119}
                  sizes="(max-width: 900px) 100vw, 640px"
                  unoptimized
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </Reveal>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block hdd-block--soft ab-journey" labelledBy="about-journey-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="about-journey-title"
                eyebrow={page.journey.eyebrow}
                title={page.journey.title}
              />
            </Reveal>
            <div className="ab-chapters">
              {page.journey.chapters.map((chapter, index) => (
                <Reveal key={chapter.title} delay={index * 0.06}>
                  <article className="ab-chapter">
                    <span className="ab-chapter-mark" aria-hidden="true" />
                    <h3>{chapter.title}</h3>
                    <p>{chapter.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block ab-purpose" labelledBy="about-purpose-title">
          <div className="wrap">
            <Reveal>
              <SectionHead id="about-purpose-title" eyebrow={page.purpose.eyebrow} title={page.purpose.title} />
            </Reveal>
            <div className="ab-purpose-grid">
              {([page.purpose.vision, page.purpose.mission] as const).map((item, index) => (
                <Reveal key={item.title} delay={index * 0.08}>
                  <article className="ab-purpose-card">
                    <span className="ab-ico">
                      <MenuIcon name={index === 0 ? 'rocket' : 'heartPulse'} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block hdd-block--soft ab-work" labelledBy="about-work-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="about-work-title"
                eyebrow={page.work.eyebrow}
                title={page.work.title}
              />
            </Reveal>
            <div className="ab-work-grid">
              {page.work.items.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: reduce ? 0 : (index % 4) * 0.06, ease }}
                >
                  <Link className="ab-work-card" href={item.href}>
                    <span className="ab-ico">
                      <MenuIcon name={item.icon} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className="ab-card-more">
                      Explore <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block ab-drives" labelledBy="about-drives-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="about-drives-title"
                eyebrow={page.drives.eyebrow}
                title={page.drives.title}
              />
            </Reveal>
            <div className="ab-drives-grid">
              {page.drives.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <article className="ab-drive">
                    <span className="ab-ico ab-ico--soft">
                      <MenuIcon name={item.icon} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block hdd-block--soft ab-why" labelledBy="about-why-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="about-why-title"
                eyebrow={page.why.eyebrow}
                title={page.why.title}
              />
            </Reveal>
            <ol className="ab-why-list">
              {page.why.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.04}>
                  <li>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block ab-ind" labelledBy="about-industries-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="about-industries-title"
                eyebrow={page.industries.eyebrow}
                title={page.industries.title}
              />
            </Reveal>
            <div className="ab-ind-grid">
              {page.industries.items.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: reduce ? 0 : (index % 4) * 0.04, ease }}
                >
                  <Link className="ab-ind-card" href={item.href}>
                    <span className="ab-ind-ico">
                      <Image src={item.icon} alt="" width={32} height={32} unoptimized />
                    </span>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="ab-ind-more">
              <Link href={page.industries.viewAll.href} className="hdd-btn hdd-btn--primary">
                {page.industries.viewAll.label}
              </Link>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block hdd-block--soft ab-tech" labelledBy="about-tech-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="about-tech-title"
                eyebrow={page.technology.eyebrow}
                title={page.technology.title}
              />
            </Reveal>
            <ul className="ab-tech-list">
              {page.technology.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block ab-approach" labelledBy="about-approach-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="about-approach-title"
                eyebrow={page.approach.eyebrow}
                title={page.approach.title}
              />
            </Reveal>
            <ol className="ab-steps">
              {page.approach.steps.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block hdd-block--soft ab-partnership" labelledBy="about-partnership-title">
          <div className="wrap ab-partner-grid ab-partner-grid--flip">
            <Reveal>
              <figure className="ab-partner-media">
                <Image
                  src={page.partnership.image}
                  alt={page.partnership.imageAlt}
                  width={1405}
                  height={1119}
                  sizes="(max-width: 900px) 100vw, 640px"
                  unoptimized
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </Reveal>
            <Reveal delay={0.08}>
              <span className="hdd-sec-badge">{page.partnership.eyebrow}</span>
              <h2 id="about-partnership-title">{page.partnership.title}</h2>
              {page.partnership.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </Reveal>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block ab-culture" labelledBy="about-culture-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="about-culture-title"
                eyebrow={page.culture.eyebrow}
                title={page.culture.title}
              />
            </Reveal>
            <div className="ab-drives-grid">
              {page.culture.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <article className="ab-drive">
                    <span className="ab-ico ab-ico--soft">
                      <MenuIcon name={item.icon} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <div className="ab-culture-cta">
                <Link href={page.culture.cta.href} className="hdd-btn hdd-btn--primary">
                  {page.culture.cta.label}
                </Link>
              </div>
            </Reveal>
          </div>
        </RevealSection>

        <RevealSection className="hdd-block hdd-faq" labelledBy="about-faq-title">
          <div className="wrap hdd-faq-grid">
            <Reveal className="hdd-faq-copy">
              <span className="hdd-sec-badge hdd-sec-badge--ghost">Questions</span>
              <h2 id="about-faq-title">Frequently asked questions</h2>
              <p>Straight answers about services, industries, existing applications, and how a project starts.</p>
              <ContactPopupButton className="hdd-btn hdd-btn--primary">
                {page.cta.button}
              </ContactPopupButton>
            </Reveal>
            <div className="hdd-faq-list">
              {page.faqs.map((faq, index) => (
                <details key={faq.q} open={index === 0}>
                  <summary>
                    {faq.q}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </RevealSection>

        <CaseStudyIndustryCta
          openContactPopup
          id="about-cta"
          titleId="about-cta-title"
          eyebrow={page.cta.eyebrow}
          title={page.cta.title}
          description={page.cta.text}
          buttonLabel={page.cta.button}
          image={aboutCategoryCtaImage}
          imageAlt={aboutCategoryCtaImageAlt}
        />
      </div>

      <TestimonialsCarousel />
      <LifeAt title="Life @ MyCloudPulse" />
    </div>
  );
}
