'use client';

import '@/styles/ewallet-app.scss';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { ewalletPage as page } from '@/data/ewallet';
import { serveIndustries } from '@/data/industries';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';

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

export function EwalletAppPage() {
  const reduce = useReducedMotion();

  return (
    <div className="hdd ewa">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={serviceJsonLd(page.navLabel, page.seoDescription, `${SITE_URL}/${page.slug}`)} />

      <section className="hdd-hero ewa-hero">
        <div className="ewa-hero-blob ewa-hero-blob--a" aria-hidden="true" />
        <div className="ewa-hero-blob ewa-hero-blob--b" aria-hidden="true" />
        <div className="ewa-hero-dots" aria-hidden="true" />

        <div className="wrap ewa-hero-grid">
          <motion.div
            className="hdd-hero-copy ewa-hero-copy"
            initial={reduce ? false : { opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease }}
          >
            <nav className="hdd-crumbs ewa-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">Services</Link>
              <span>/</span>
              <span>{page.navLabel}</span>
            </nav>
            <motion.p
              className="hdd-eyebrow ewa-eyebrow"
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
              <Link href={page.hero.ctaPrimary.href} className="hdd-btn hdd-btn--primary hdd-btn--pulse">
                {page.hero.ctaPrimary.label}
              </Link>
              <Link href={page.hero.ctaSecondary.href} className="hdd-btn ewa-btn-ghost">
                {page.hero.ctaSecondary.label}
              </Link>
            </motion.div>
            <motion.ul
              className="ewa-hero-chips"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4, ease }}
            >
              {page.hero.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            className="ewa-hero-media"
            initial={reduce ? false : { opacity: 0, y: 36, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.18, ease }}
          >
            <Image
              src={page.hero.image}
              alt="Modern eWallet app with secure send and receive payments"
              width={1152}
              height={864}
              priority
              className="ewa-hero-phone"
            />
          </motion.div>
        </div>

        <div className="wrap">
          <div className="hdd-stats ewa-stats">
            {page.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : 0.42 + i * 0.06, ease }}
                whileHover={reduce ? undefined : { y: -4, scale: 1.02 }}
              >
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <RevealSection className="hdd-block ewa-highlights-block">
        <div className="wrap">
          <StaggerGrid className="ewa-highlights">
            {page.highlights.map((item) => (
              <article className="ewa-highlight" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block">
        <div className="wrap ewa-intro">
          <Reveal>
            <span className="hdd-sec-badge">{page.intro.eyebrow}</span>
            <h2>{page.intro.title}</h2>
            <p>{page.intro.text}</p>
            <aside className="hdd-aside hdd-aside--lift ewa-aside">
              <h3>{page.intro.asideTitle}</h3>
              <p>{page.intro.asideText}</p>
              <Link href="/contact" className="hdd-btn hdd-btn--primary">
                Connect With Us
              </Link>
            </aside>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="ewa-intro-media">
              <Image
                src={page.intro.image}
                alt="Seamless digital wallet transactions"
                width={640}
                height={480}
                unoptimized
              />
            </div>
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
              <Link href={page.midCta.href} className="hdd-btn hdd-btn--light hdd-banner-btn">
                {page.midCta.button}
              </Link>
            </div>
          </Reveal>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block hdd-block--soft">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.walletTypes.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.walletTypes.title}</h2>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3">
            {page.walletTypes.items.map((item) => (
              <article className="ewa-type-card" key={item.title}>
                <span className="ewa-type-ico">
                  <Image src={item.icon} alt="" width={72} height={72} unoptimized />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.panels.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.panels.title}</h2>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3">
            {page.panels.items.map((item) => (
              <article className="ewa-panel-card" key={item.title}>
                <div className="ewa-panel-media">
                  <Image src={item.image} alt={item.title} width={420} height={280} unoptimized />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block hdd-block--soft">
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
              <article className="hdd-benefit-card" key={item.title}>
                <div className="hdd-benefit-top">
                  <span className="hdd-benefit-num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block hdd-block--industries">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">Industries</span>
              <h2 className="hdd-sec-title">Industries We Serve</h2>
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
      </RevealSection>

      <TestimonialsCarousel />

      <RevealSection className="hdd-block">
        <div className="wrap">
          <div className="hdd-bottom-cta">
            <div className="hdd-bottom-cta-inner">
              <div>
                <h2>{page.cta.title}</h2>
                <p>{page.cta.text}</p>
              </div>
              <Link href="/contact" className="hdd-btn hdd-btn--primary hdd-btn--pulse">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
