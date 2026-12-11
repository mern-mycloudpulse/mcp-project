'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { hireFlutterPage as page } from '@/data/hireFlutter';
import { IndustriesServe } from '@/components/IndustriesServe';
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

export function HireFlutterPage() {
  const reduce = useReducedMotion();

  return (
    <div className="hdd hfl">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={serviceJsonLd(page.navLabel, page.seoDescription, `${SITE_URL}/${page.slug}`)} />

      {/* Hero */}
      <section className="hdd-hero hfl-hero">
        <div className="wrap hdd-hero-grid">
          <motion.div
            className="hdd-hero-copy"
            initial={reduce ? false : { opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease }}
          >
            <nav className="hdd-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">Services</Link>
              <span>/</span>
              <span>{page.navLabel}</span>
            </nav>
            <motion.p
              className="hdd-eyebrow"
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
              <Link href={page.hero.ctaSecondary.href} className="hdd-btn hdd-btn--ghost">
                {page.hero.ctaSecondary.label}
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="hdd-hero-media hfl-hero-media"
            initial={reduce ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease }}
          >
            <Image
              src="/images/services/hire-flutter-app-developers/flutter-hero-devices.webp"
              alt="Desktop and mobile application interface preview"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1100px) 660px, 620px"
              priority
            />
          </motion.div>
        </div>

        <div className="wrap">
          <div className="hdd-stats">
            {page.stats.map((s, i) => (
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

      {/* Intro */}
      <RevealSection className="hdd-block">
        <div className="wrap">
          <div className="hdd-split hfl-intro">
            <Reveal>
              <span className="hdd-sec-badge">{page.intro.eyebrow}</span>
              <h2>{page.intro.title}</h2>
              <p>{page.intro.text}</p>
              <aside className="hdd-aside hdd-aside--lift" style={{ marginTop: 20 }}>
                <h3>{page.pitch.title}</h3>
                <p>{page.pitch.text}</p>
                <Link href="/contact" className="hdd-btn hdd-btn--primary">
                  Hire Flutter Developers
                </Link>
              </aside>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="hfl-intro-media">
                <Image
                  src={page.intro.image}
                  alt="Top Flutter App Developers"
                  width={640}
                  height={520}
                  unoptimized
                />
              </div>
            </Reveal>
          </div>
        </div>
      </RevealSection>

      {/* Why Flutter */}
      <RevealSection className="hdd-block hdd-block--benefits">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.whyFlutter.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.whyFlutter.title}</h2>
              <p className="hdd-sec-lead">{page.whyFlutter.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3 hdd-benefit-grid">
            {page.whyFlutter.items.map((item, i) => (
              <article className="hdd-benefit-card" key={item.title}>
                <div className="hdd-benefit-top">
                  <span className="hdd-benefit-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="hdd-benefit-ico" aria-hidden="true">
                    {['◈', '◉', '◇', '▣', '◎', '⬡'][i] ?? '●'}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* Why hire + CTA strip */}
      <RevealSection className="hdd-mid-cta">
        <div className="wrap hdd-mid-cta-inner">
          <Reveal y={20}>
            <p className="hfl-mid-eyebrow">{page.whyHire.eyebrow}</p>
            <h2>{page.whyHire.ctaTitle}</h2>
            <p>{page.whyHire.ctaText}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <Link href="/contact" className="hdd-btn hdd-btn--light hdd-btn--pulse">
              {page.whyHire.button}
            </Link>
          </Reveal>
        </div>
      </RevealSection>

      {/* Offerings */}
      <RevealSection className="hdd-block">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.offerings.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.offerings.title}</h2>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-2">
            {page.offerings.items.map((item, i) => (
              <article className="hdd-model-card" key={item.title}>
                <span className="hdd-model-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* Code quality */}
      <RevealSection className="hdd-block hdd-block--soft">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.quality.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.quality.title}</h2>
              <p className="hdd-sec-lead">{page.quality.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <div className="hdd-process">
            {page.quality.steps.map((step, i) => (
              <motion.article
                key={step.num}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.12, ease }}
                whileHover={reduce ? undefined : { y: -5 }}
              >
                <span>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Advanced */}
      <RevealSection className="hdd-block hdd-block--benefits">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.advanced.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.advanced.title}</h2>
              <p className="hdd-sec-lead">{page.advanced.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-2">
            {page.advanced.items.map((item) => (
              <article className="hdd-benefit-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* Skills */}
      <RevealSection className="hdd-block hfl-skills-section">
        <div className="wrap hfl-skills-layout">
          <div className="hfl-skills-intro">
            <span className="hdd-sec-badge">Flutter expertise</span>
            <h2>{page.skills.title}</h2>
            <Link href="/contact" className="hdd-btn hdd-btn--primary">
              Match Flutter Talent
            </Link>
          </div>
          <ul className="hfl-skills-grid">
            {page.skills.items.map((skill, i) => (
              <motion.li
                key={skill}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : i * 0.06, ease }}
              >
                <span className="hfl-skill-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="hfl-skill-icon" aria-hidden="true">✓</span>
                <p>{skill}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </RevealSection>

      {/* Why us */}
      <RevealSection className="hdd-block hdd-block--why">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.whyUs.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.whyUs.title}</h2>
              <p className="hdd-sec-lead">{page.whyUs.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3">
            {page.whyUs.items.map((item, i) => (
              <article className="hdd-why-card" key={item.title}>
                <span className="hdd-why-ico" aria-hidden="true">
                  {['◈', '★', '◎', '◇', '▣', '⬡'][i] ?? '●'}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* Choose us */}
      <RevealSection className="hdd-block hdd-block--choose">
        <div className="wrap hdd-choose">
          <Reveal>
            <span className="hdd-sec-badge">{page.chooseUs.eyebrow}</span>
            <h2>{page.chooseUs.title}</h2>
            <p>{page.chooseUs.text}</p>
            <p className="hdd-muted">{page.chooseUs.aside}</p>
          </Reveal>
          <div className="hdd-stats hdd-stats--boxed">
            {page.stats.map((s, i) => (
              <motion.div
                key={`choose-${s.label}`}
                className="hdd-stat-tile"
                initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: reduce ? 0 : i * 0.05, ease }}
                whileHover={reduce ? undefined : { scale: 1.03 }}
              >
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <Reveal>
          <div className="wrap">
            <div className="hdd-banner hdd-banner--consult">
              <div className="hdd-banner-glow" aria-hidden="true" />
              <div className="hdd-banner-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H9l-4 3.5V6.5Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="hdd-banner-copy">
                <strong className="hdd-banner-headline">
                  Let’s <em>Discuss & Start</em> IT Consultations
                </strong>
                <p>
                  Or — Just Give Us A Call:{' '}
                  <a href={page.finalCta.phoneHref}>{page.finalCta.phone}</a>
                </p>
              </div>
              <Link href={page.finalCta.href} className="hdd-btn hdd-btn--light hdd-banner-btn">
                {page.finalCta.button}
              </Link>
            </div>
          </div>
        </Reveal>
      </RevealSection>

      {/* Industries */}
      <IndustriesServe />

      {/* Testimonials — shared across the website */}
      <TestimonialsCarousel />

      {/* Bottom CTA */}
      <RevealSection className="hdd-block">
        <div className="wrap">
          <div className="hdd-bottom-cta">
            <div className="hdd-bottom-cta-inner">
              <div>
                <h2>Let&apos;s start a new Flutter project together!</h2>
                <p>Reach out and we will get in touch within 24 hours.</p>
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
