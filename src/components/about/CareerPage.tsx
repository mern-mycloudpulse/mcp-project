'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';
import { careerPage as page } from '@/data/about/careerPage';
import { careerRoles } from '@/data/about/careerApplication';
import { AboutPageHero } from '@/components/about/AboutPageHero';
import { CareerApplicationForm } from '@/components/about/CareerApplicationForm';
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

function SectionHead({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div className="hdd-sec-head ab-sec-head">
      <span className="hdd-sec-badge">{eyebrow}</span>
      <h2 id={id} className="hdd-sec-title">
        {title}
      </h2>
    </div>
  );
}

export function CareerPage() {
  return (
    <div className="ab-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(page.faqs)} />

      <AboutPageHero
        headingId="career-hero-title"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.lead}
        image={page.hero.image}
        primaryCta={page.hero.cta}
      />

      <div className="hdd ab hww">
        <section id="openings" className="hdd-block" aria-labelledby="career-why-title">
          <div className="wrap">
            <Reveal>
              <SectionHead id="career-why-title" eyebrow={page.why.eyebrow} title={page.why.title} />
            </Reveal>
            <div className="hww-quality cr-role-grid">
              {careerRoles.map((role, index) => (
                <Reveal key={role.title} delay={(index % 3) * 0.05}>
                  <article className="ab-drive">
                    <span className="ab-ico ab-ico--soft">
                      <MenuIcon name={role.icon} />
                    </span>
                    <h3>{role.title}</h3>
                    <p>{role.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="hdd-block hdd-block--soft" aria-labelledby="career-culture-title">
          <div className="wrap hww-split hww-partner">
            <Reveal className="hww-copy">
              <span className="hdd-sec-badge">{page.culture.eyebrow}</span>
              <h2 id="career-culture-title">{page.culture.title}</h2>
              {page.culture.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <Link href={page.culture.cta.href} className="hdd-btn hdd-btn--primary">
                {page.culture.cta.label}
              </Link>
            </Reveal>
            <Reveal className="hww-photo-frame">
              <Image
                src={page.culture.image}
                alt={page.culture.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 560px"
                unoptimized
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>
        </section>

        <CareerApplicationForm />

        <section className="hdd-block hdd-faq" aria-labelledby="career-faq-title">
          <div className="wrap hdd-faq-grid">
            <Reveal className="hdd-faq-copy">
              <span className="hdd-sec-badge hdd-sec-badge--ghost">Questions</span>
              <h2 id="career-faq-title">Frequently asked questions</h2>
              <p>How to apply, which roles are hired, and what happens after you submit an application.</p>
              <Link href="#career-application" className="hdd-btn hdd-btn--primary">
                Register your interest
              </Link>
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
          id="career-cta"
          titleId="career-cta-title"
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
