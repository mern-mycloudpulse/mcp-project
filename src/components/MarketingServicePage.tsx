'use client';

import '@/styles/marketing-service.scss';
import { ContactPopupButton } from '@/components/ContactPopupButton';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import {
  MARKETING_STATS,
  type MarketingServicePage as PageData,
} from '@/data/marketingServices';
import { serveIndustries } from '@/data/industries';
import { IndustriesServe } from '@/components/IndustriesServe';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { heroImageSrc } from '@/lib/heroImageSrc';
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
  as: Tag = 'section',
}: {
  children: ReactNode;
  className?: string;
  as?: 'section' | 'div';
}) {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(false);
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      className={`${className}${inView ? ' is-in' : ''}`}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -6% 0px' }}
      onViewportEnter={() => setInView(true)}
      initial={false}
      animate={reduce || inView ? { opacity: 1 } : { opacity: 0.96 }}
    >
      {children}
    </MotionTag>
  );
}

function StaggerGrid({
  className,
  children,
}: {
  className: string;
  children: ReactNode[];
}) {
  const reduce = useReducedMotion();
  return (
    <div className={className}>
      {children.map((child, i) => (
        <motion.div
          key={i}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.08, ease }}
          whileHover={reduce ? undefined : { y: -4 }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

function isRaster(src: string) {
  return /\.(jpe?g|png|webp)$/i.test(src);
}

function ManagedBenefitIcon({ index }: { index: number }) {
  const paths = [
    <><path d="M5 18a9 9 0 1 1 14 0" /><path d="m12 13 4-4" /><circle cx="12" cy="13" r="1.5" fill="white" /><path d="M8 21h8" /></>,
    <><path d="M12 2 20 5v6c0 5-3.4 8.8-8 11-4.6-2.2-8-6-8-11V5l8-3Z" /><path d="m8.5 12 2.3 2.3 4.7-4.7" /></>,
    <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5c-.7-1-2-1.5-3.5-1.5-1.9 0-3.5.8-3.5 2.5 0 3.5 7 1.5 7 5 0 1.7-1.6 2.5-3.5 2.5-1.5 0-2.8-.5-3.5-1.5M12 5v14" /></>,
    <><path d="M4 8V4h4M20 16v4h-4" /><path d="M5 5a9 9 0 0 1 14 5M19 19a9 9 0 0 1-14-5" /><path d="m15 8 4 2 2-4M9 16l-4-2-2 4" /></>,
    <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2H3Z" /><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14a5 5 0 0 1 3 4.6V20h-3" /></>,
  ];

  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[index]}</svg>;
}

function MarketingContactCta({ popup, href, className, children }: {
  popup: boolean;
  href: string;
  className: string;
  children: ReactNode;
}) {
  return popup ? (
    <ContactPopupButton className={className}>{children}</ContactPopupButton>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  );
}

export function MarketingServicePage({ page, openContactPopup = false }: { page: PageData; openContactPopup?: boolean }) {
  const reduce = useReducedMotion();
  const managed = page.slug === 'managed-it-services';
  const rasterHero = isRaster(page.hero.image);
  const heroFit = page.hero.fit ?? (rasterHero ? 'cover' : 'contain');
  const mediaClass =
    heroFit === 'contain' ? 'msp-hero-media msp-hero-media--art' : 'msp-hero-media msp-hero-media--photo';

  return (
    <div className={`hdd msp${managed ? ' msp--managed' : ''}`}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={serviceJsonLd(page.navLabel, page.seoDescription, `${SITE_URL}/${page.slug}`)} />

      <section className="hdd-hero msp-hero">
        <div className="msp-hero-orb" aria-hidden="true" />
        <div className="wrap msp-hero-grid">
          <motion.div
            className="hdd-hero-copy msp-hero-copy"
            initial={reduce ? false : { opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease }}
          >
            <nav className="hdd-crumbs msp-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">Services</Link>
              <span>/</span>
              <span>{page.navLabel}</span>
            </nav>
            <motion.p
              className="hdd-eyebrow msp-eyebrow"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease }}
            >
              {page.hero.eyebrow}
            </motion.p>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease }}
            >
              {page.hero.title}
            </motion.h1>
            <motion.p
              className="hdd-hero-lead"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease }}
            >
              {page.hero.lead}
            </motion.p>
            <motion.div
              className="hdd-actions"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease }}
            >
              <MarketingContactCta popup={openContactPopup} href="/contact" className="hdd-btn hdd-btn--primary hdd-btn--pulse">
                Get Started
              </MarketingContactCta>
              <MarketingContactCta popup={openContactPopup} href="/contact" className={`hdd-btn ${managed ? 'hdd-btn--ghost' : 'msp-btn-ghost'}`}>
                Request A Quote
              </MarketingContactCta>
            </motion.div>
            {page.hero.chips?.length ? (
              <motion.ul
                className="msp-hero-chips"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.4, ease }}
              >
                {page.hero.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </motion.ul>
            ) : null}
          </motion.div>

          <motion.div
            className={mediaClass}
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease }}
          >
            <Image
              src={heroImageSrc(page.hero.image) || page.hero.image}
              alt={managed ? 'Managed IT operations dashboard showing infrastructure, security, uptime, and support' : page.navLabel}
              width={managed ? 1920 : rasterHero ? 1920 : 640}
              height={managed ? 1280 : rasterHero ? 1440 : 560}
              sizes={managed ? '(max-width: 900px) 90vw, (max-width: 1200px) 45vw, 620px' : undefined}
              priority
              unoptimized
              className="msp-hero-img"
            />
          </motion.div>
        </div>

        <div className="wrap">
          <div className="hdd-stats msp-stats">
            {MARKETING_STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : 0.4 + i * 0.06, ease }}
                whileHover={reduce ? undefined : { y: -4, scale: 1.02 }}
              >
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <RevealSection className="hdd-block">
        <div className="wrap hdd-split">
          <Reveal>
            <span className="hdd-sec-badge">{page.intro.eyebrow}</span>
            <h2>{page.intro.title}</h2>
            <p>{page.intro.text}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <aside className="hdd-aside hdd-aside--lift">
              <h3>{page.intro.asideTitle}</h3>
              <p>{page.intro.asideText}</p>
              <MarketingContactCta popup={openContactPopup} href="/contact" className="hdd-btn hdd-btn--primary">
                Connect With Us
              </MarketingContactCta>
            </aside>
          </Reveal>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block hdd-block--benefits">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.offerings.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.offerings.title}</h2>
              <p className="hdd-sec-lead">{page.offerings.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3 hdd-benefit-grid">
            {page.offerings.items.map((item, i) => (
              <article className="hdd-benefit-card" key={item.title}>
                <div className="hdd-benefit-top">
                  <span className="hdd-benefit-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="hdd-benefit-ico" aria-hidden="true">
                    {['◈', '◉', '◇', '▣', '◎', '⬡', '★', '✦'][i] ?? '●'}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
          <Reveal delay={0.1}>
            <div className="hdd-banner">
              <div className="hdd-banner-glow" aria-hidden="true" />
              <div className="hdd-banner-copy">
                <strong>{page.midCta.title}</strong>
                <p>{page.midCta.text}</p>
              </div>
              <MarketingContactCta popup={openContactPopup} href={page.midCta.href} className="hdd-btn hdd-btn--light hdd-banner-btn">
                {page.midCta.button}
              </MarketingContactCta>
            </div>
          </Reveal>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.benefits.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.benefits.title}</h2>
              <p className="hdd-sec-lead">{page.benefits.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3">
            {page.benefits.items.map((item, i) => (
              <article className="hdd-benefit-card msp-icon-card" key={item.title}>
                {managed ? (
                  <span className="msp-managed-benefit-icon"><ManagedBenefitIcon index={i} /></span>
                ) : item.icon ? (
                  <span className="msp-item-ico">
                    <Image src={item.icon} alt="" width={48} height={48} unoptimized />
                  </span>
                ) : (
                  <span className="hdd-benefit-ico" aria-hidden="true">
                    ◈
                  </span>
                )}
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {page.whyUs ? (
        <RevealSection className="hdd-block hdd-block--soft">
          <div className="wrap">
            <Reveal>
              <div className="hdd-sec-head">
                <span className="hdd-sec-badge">{page.whyUs.eyebrow}</span>
                <h2 className="hdd-sec-title">{page.whyUs.title}</h2>
                <span className="hdd-sec-rule" aria-hidden="true" />
              </div>
            </Reveal>
            <StaggerGrid className="hdd-grid-3">
              {page.whyUs.items.map((item) => (
                <article className="hdd-benefit-card msp-icon-card" key={item.title}>
                  {item.icon ? (
                    <span className="msp-item-ico">
                      <Image src={item.icon} alt="" width={48} height={48} unoptimized />
                    </span>
                  ) : null}
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </StaggerGrid>
          </div>
        </RevealSection>
      ) : null}

      {page.process ? (
        <RevealSection className="hdd-block hdd-block--soft">
          <div className="wrap">
            <Reveal>
              <div className="hdd-sec-head">
                <span className="hdd-sec-badge">{page.process.eyebrow}</span>
                <h2 className="hdd-sec-title">{page.process.title}</h2>
                <span className="hdd-sec-rule" aria-hidden="true" />
              </div>
            </Reveal>
            <div className="hdd-process">
              {page.process.items.map((step, i) => (
                <motion.article
                  key={step.title}
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.1, ease }}
                  whileHover={reduce ? undefined : { y: -5 }}
                >
                  {step.icon ? (
                    <span className="msp-process-ico">
                      <Image src={step.icon} alt="" width={40} height={40} unoptimized />
                    </span>
                  ) : (
                    <span>{String(i + 1).padStart(2, '0')}</span>
                  )}
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </RevealSection>
      ) : null}

      {managed ? <IndustriesServe /> : <RevealSection className="hdd-block hdd-block--industries">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">Industries</span>
              <h2 className="hdd-sec-title">Industries We Serve</h2>
              <p className="hdd-sec-lead">
                Custom solutions across healthcare, fintech, retail, education, and more.
              </p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <div className="hdd-industries">
            {serveIndustries.map((i, idx) => (
              <motion.article
                key={i.name}
                className="hdd-ind-card"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: reduce ? 0 : idx * 0.04, ease }}
                whileHover={reduce ? undefined : { y: -6, scale: 1.02 }}
              >
                <span className="hdd-ind-ico">
                  <Image src={i.icon} alt="" width={36} height={36} unoptimized />
                </span>
                <span>{i.name}</span>
              </motion.article>
            ))}
          </div>
        </div>
      </RevealSection>}

      <TestimonialsCarousel />

      <RevealSection className="hdd-block">
        <div className="wrap">
          <div className="hdd-bottom-cta">
            <div className="hdd-bottom-cta-inner">
              <div>
                <h2>{page.cta.title}</h2>
                <p>{page.cta.text}</p>
              </div>
              <MarketingContactCta popup={openContactPopup} href="/contact" className="hdd-btn hdd-btn--primary hdd-btn--pulse">
                Contact Us
              </MarketingContactCta>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
