'use client';

import { type ReactNode } from 'react';
import { ContactPopupButton } from '@/components/ContactPopupButton';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { lifeAlbumPath, lifeAtPage as page } from '@/data/about/lifeAtPage';
import { ServiceHero } from '@/components/ServiceHero';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
const ease = [0.22, 1, 0.36, 1] as const;
const years = [2026, 2025, 2024] as const;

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

export function LifeAtPage() {
  const reduce = useReducedMotion();

  return (
    <div className="ab-page life">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />

      <ServiceHero
        className="ab-svc-hero"
        headingId="life-hero-title"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.lead}
        backgroundImage={page.hero.image}
        posterImage={page.hero.image}
        backgroundPosition="72% center"
        contentWidth="720px"
        overlayGradient="linear-gradient(90deg, #071426 0%, rgba(8, 22, 43, 0.94) 38%, rgba(8, 22, 43, 0.62) 64%, rgba(8, 22, 43, 0.38) 100%)"
        primaryCta={{ label: page.hero.ctaPrimary.label, href: page.hero.ctaPrimary.href }}
        secondaryCta={{ label: page.hero.ctaSecondary.label, href: page.hero.ctaSecondary.href }}
      />

      <div className="hdd">
        <section className="hdd-block" id="moments" aria-labelledby="life-moments-title">
          <div className="wrap">
            <Reveal>
              <div className="hdd-sec-head">
                <span className="hdd-sec-badge">{page.events.eyebrow}</span>
                <h2 id="life-moments-title" className="hdd-sec-title">
                  {page.events.title}
                </h2>
              </div>
            </Reveal>

            {years.map((year) => {
              const items = page.events.items.filter((event) => event.year === year);
              return (
                <div className="life-year" key={year}>
                  <h3 className="life-year-label">
                    <span>{year}</span>
                  </h3>
                  <div className="life-events-grid">
                    {items.map((event, index) => (
                      <motion.article
                        className="life-event-card"
                        key={event.title}
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: reduce ? 0 : (index % 3) * 0.06, ease }}
                      >
                        <Link className="life-event-link" href={lifeAlbumPath(event)} target="_blank" rel="noopener">
                          <div className="life-event-media">
                            <Image src={event.image} alt="" width={800} height={475} unoptimized loading="lazy" decoding="async" />
                          </div>
                          <div className="life-event-body">
                            <h3>{event.title}</h3>
                            <span aria-hidden="true">→</span>
                          </div>
                        </Link>
                      </motion.article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="life-close" aria-labelledby="life-cta-title">
          <div className="wrap">
            <div className="life-close-panel">
              <div className="life-close-copy">
                <h2 id="life-cta-title">{page.cta.title}</h2>
                <p>{page.cta.text}</p>
                <ContactPopupButton className="hdd-btn hdd-btn--primary hdd-btn--pulse">
                  Contact Us
                </ContactPopupButton>
              </div>
              <div className="life-close-photo" aria-hidden="true">
                <Image src={page.cta.image} alt="" fill sizes="(max-width: 800px) 100vw, 30vw" unoptimized loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>
      </div>

      <TestimonialsCarousel />
    </div>
  );
}
