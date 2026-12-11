'use client';

import { type ReactNode } from 'react';
import { ContactPopupButton } from '@/components/ContactPopupButton';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';
import { howWeWorkPage as page } from '@/data/about/howWeWorkPage';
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
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay: reduce ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({ id, title }: { id: string; eyebrow?: string; title: string }) {
  return (
    <div className="hdd-sec-head ab-sec-head">
      <h2 id={id} className="hdd-sec-title">
        {title}
      </h2>
    </div>
  );
}

function stepNo(index: number) {
  return String(index + 1).padStart(2, '0');
}

export function HowWeWorkPage() {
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
        headingId="how-we-work-hero-title"
        title={page.hero.title}
        description={page.hero.lead}
        backgroundImage={page.hero.image}
        posterImage={page.hero.image}
        backgroundPosition="68% center"
        contentWidth="720px"
        overlayGradient="linear-gradient(90deg, #071426 0%, rgba(8, 22, 43, 0.92) 34%, rgba(8, 22, 43, 0.42) 58%, rgba(8, 22, 43, 0.18) 100%)"
        primaryCta={{ label: page.hero.cta.label, href: page.hero.cta.href }}
      />

      <div className="hdd ab hww">
        <section className="hdd-block" aria-labelledby="hww-principles-title">
          <div className="wrap">
            <Reveal>
              <SectionHead id="hww-principles-title" eyebrow={page.principles.eyebrow} title={page.principles.title} />
            </Reveal>
            <div className="hww-principles">
              {page.principles.items.map((item, index) => (
                <Reveal key={item.title} delay={(index % 3) * 0.05}>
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
        </section>

        <section className="hdd-block hdd-block--soft" aria-labelledby="hww-start-title">
          <div className="wrap">
            <Reveal>
              <SectionHead id="hww-start-title" eyebrow={page.start.eyebrow} title={page.start.title} />
            </Reveal>
            <ol className="hww-kick">
              {page.start.steps.map((step, index) => (
                <motion.li
                  key={step.title}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.06, ease }}
                >
                  <span>{stepNo(index)}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        <section className="hdd-block" aria-labelledby="hww-consulting-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="hww-consulting-title"
                eyebrow={page.consulting.eyebrow}
                title={page.consulting.title}
              />
            </Reveal>
            <div className="hww-split hww-consult">
              <div className="hww-consult-col">
                <Reveal className="hww-copy">
                  {page.consulting.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </Reveal>
                <figure className="hww-photo">
                  <Image
                    src={page.consulting.image}
                    alt={page.consulting.imageAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 540px"
                    unoptimized
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
              <ul className="hww-points">
                {page.consulting.items.map((item, index) => (
                  <motion.li
                    key={item.title}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: reduce ? 0 : index * 0.04, ease }}
                  >
                    <span className="ab-ico ab-ico--soft">
                      <MenuIcon name={item.icon} />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="hdd-block hdd-block--soft" aria-labelledby="hww-lifecycle-title">
          <div className="wrap">
            <Reveal>
              <SectionHead id="hww-lifecycle-title" eyebrow={page.lifecycle.eyebrow} title={page.lifecycle.title} />
            </Reveal>
            <ol className="hww-flow">
              {page.lifecycle.stages.map((stage, index) => (
                <motion.li
                  key={stage.title}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: reduce ? 0 : (index % 4) * 0.05, ease }}
                >
                  <span>{stepNo(index)}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        <section className="hdd-block" aria-labelledby="hww-communication-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="hww-communication-title"
                eyebrow={page.communication.eyebrow}
                title={page.communication.title}
              />
            </Reveal>
            <div className="hww-quad">
              {page.communication.items.map((item, index) => (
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
        </section>

        <section className="hdd-block hdd-block--soft" aria-labelledby="hww-scope-title">
          <div className="wrap hww-split hww-scope">
            <Reveal className="hww-copy">
              <h2 id="hww-scope-title">{page.scope.title}</h2>
              {page.scope.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <ContactPopupButton className="hdd-btn hdd-btn--primary">
                {page.scope.cta.label}
              </ContactPopupButton>
            </Reveal>
            <Reveal delay={0.08}>
              <ul className="hww-checks">
                {page.scope.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="hdd-block" aria-labelledby="hww-quality-title">
          <div className="wrap">
            <Reveal>
              <SectionHead id="hww-quality-title" eyebrow={page.quality.eyebrow} title={page.quality.title} />
            </Reveal>
            <div className="hww-quality">
              {page.quality.items.map((item, index) => (
                <Reveal key={item.title} delay={(index % 3) * 0.05}>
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
        </section>

        <section className="hdd-block hdd-block--soft" aria-labelledby="hww-engagement-title">
          <div className="wrap">
            <Reveal>
              <SectionHead
                id="hww-engagement-title"
                eyebrow={page.engagement.eyebrow}
                title={page.engagement.title}
              />
            </Reveal>
            <div className="hww-models">
              {page.engagement.models.map((model, index) => (
                <Reveal key={model.title} delay={index * 0.05}>
                  <article className="hww-model">
                    <span className="ab-ico">
                      <MenuIcon name={model.icon} />
                    </span>
                    <h3>{model.title}</h3>
                    <p>{model.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <div className="ab-culture-cta">
                <ContactPopupButton className="hdd-btn hdd-btn--primary">
                  {page.engagement.cta.label}
                </ContactPopupButton>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="hdd-block" aria-labelledby="hww-tech-title">
          <div className="wrap">
            <Reveal>
              <SectionHead id="hww-tech-title" eyebrow={page.technology.eyebrow} title={page.technology.title} />
            </Reveal>
            <Reveal className="hww-statement">
              {page.technology.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </Reveal>
            <Reveal>
              <figure className="hww-showcase">
                <Image
                  src={page.technology.image}
                  alt={page.technology.imageAlt}
                  width={1923}
                  height={818}
                  sizes="(max-width: 1100px) 100vw, 1040px"
                  unoptimized
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </Reveal>
            <ul className="ab-tech-list">
              {page.technology.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="hdd-block hdd-block--soft" aria-labelledby="hww-after-title">
          <div className="wrap">
            <Reveal>
              <SectionHead id="hww-after-title" eyebrow={page.afterLaunch.eyebrow} title={page.afterLaunch.title} />
            </Reveal>
            <div className="hww-after">
              {page.afterLaunch.items.map((item, index) => (
                <Reveal key={item.title} delay={(index % 3) * 0.05}>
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
        </section>

        <section className="hdd-block" aria-labelledby="hww-partnership-title">
          <div className="wrap hww-split hww-partner">
            <Reveal className="hww-copy">
              <h2 id="hww-partnership-title">{page.partnership.title}</h2>
              {page.partnership.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <ContactPopupButton className="hdd-btn hdd-btn--primary">
                {page.partnership.cta.label}
              </ContactPopupButton>
            </Reveal>
            <Reveal className="hww-photo-frame">
              <Image
                src={page.partnership.image}
                alt={page.partnership.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 560px"
                unoptimized
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>
        </section>

        <section className="hdd-block hdd-faq" aria-labelledby="hww-faq-title">
          <div className="wrap hdd-faq-grid">
            <Reveal className="hdd-faq-copy">
              <h2 id="hww-faq-title">Frequently asked questions</h2>
              <p>How a project starts, how scope changes, and what support looks like after launch.</p>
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
        </section>

        <CaseStudyIndustryCta
          openContactPopup
          id="hww-cta"
          titleId="hww-cta-title"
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
