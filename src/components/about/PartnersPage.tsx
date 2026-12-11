'use client';

import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { partnersPage as page } from '@/data/about/partnersPage';
import { ServiceHero } from '@/components/ServiceHero';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { LifeAt } from '@/components/LifeAt';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { aboutCategoryCtaImage, aboutCategoryCtaImageAlt } from '@/data/about/aboutCta';

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.55, delay: reduce ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function PartnersPage() {
  return (
    <div className="ab-page ptn">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />

      <ServiceHero
        className="ab-svc-hero"
        headingId="partners-hero-title"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.lead}
        backgroundImage={page.hero.image}
        posterImage={page.hero.image}
        backgroundPosition="68% center"
        contentWidth="760px"
        overlayGradient="linear-gradient(90deg, #071426 0%, rgba(8, 22, 43, 0.92) 36%, rgba(8, 22, 43, 0.45) 62%, rgba(8, 22, 43, 0.2) 100%)"
        primaryCta={{ label: page.hero.cta.label, action: 'contact-popup' }}
      />

      <div className="hdd">
        <section className="hdd-block" aria-labelledby="partners-roster-title">
          <div className="wrap">
            <Reveal>
              <div className="ptn-intro">
                <p className="ptn-kicker">{page.roster.eyebrow}</p>
                <h2 id="partners-roster-title">{page.roster.title}</h2>
                <p className="ptn-lead">{page.roster.lead}</p>
              </div>
            </Reveal>

            <div className="ptn-stages">
              {page.roster.items.map((partner, index) => (
                <Reveal key={partner.name} delay={index * 0.06}>
                  <article className={`ptn-stage${index % 2 === 1 ? ' is-flip' : ''}`}>
                    <div className={`ptn-stage-plate${partner.tone === 'light' ? ' is-light' : ''}`}>
                      <img src={partner.image} alt={`${partner.name} logo`} />
                    </div>
                    <div className="ptn-stage-body">
                      <p className="ptn-field">{partner.field}</p>
                      <h3>{partner.name}</h3>
                      {partner.paragraphs.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="hdd-block hdd-block--soft" aria-labelledby="partners-why-title">
          <div className="wrap">
            <Reveal>
              <div className="hdd-sec-head ptn-head">
                <span className="hdd-sec-badge">{page.why.eyebrow}</span>
                <h2 id="partners-why-title" className="hdd-sec-title">
                  {page.why.title}
                </h2>
                <p className="ptn-lead">{page.why.lead}</p>
              </div>
            </Reveal>
            <div className="ptn-why-grid">
              {page.why.items.map((item, index) => (
                <Reveal key={item.title} delay={(index % 3) * 0.05}>
                  <article className="ptn-why-card">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="hdd-block" aria-labelledby="partners-approach-title">
          <div className="wrap ptn-approach">
            <Reveal>
              <div className="hdd-sec-head ptn-head">
                <span className="hdd-sec-badge">{page.approach.eyebrow}</span>
                <h2 id="partners-approach-title" className="hdd-sec-title">
                  {page.approach.title}
                </h2>
              </div>
              <div className="ptn-belief">
                <p className="ptn-belief-line">{page.approach.paragraphs[0]}</p>
                <div>
                  {page.approach.paragraphs.slice(1).map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <CaseStudyIndustryCta
          openContactPopup
          id="partners-cta"
          titleId="partners-cta-title"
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
