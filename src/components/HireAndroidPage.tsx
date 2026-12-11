'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { hireAndroidPage as page } from '@/data/hireAndroid';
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

export function HireAndroidPage() {
  const reduce = useReducedMotion();

  return (
    <div className="hdd had">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={serviceJsonLd(page.navLabel, page.seoDescription, `${SITE_URL}/${page.slug}`)} />

      <section className="hdd-hero had-hero">
        <div className="had-hero-orb" aria-hidden="true" />
        <div className="wrap had-hero-grid">
          <motion.div
            className="hdd-hero-copy had-hero-copy"
            initial={reduce ? false : { opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease }}
          >
            <nav className="hdd-crumbs had-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">Services</Link>
              <span>/</span>
              <span>{page.navLabel}</span>
            </nav>
            <motion.p
              className="hdd-eyebrow had-eyebrow"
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
              <Link href={page.hero.ctaSecondary.href} className="hdd-btn had-btn-ghost">
                {page.hero.ctaSecondary.label}
              </Link>
            </motion.div>
            <motion.ul
              className="had-hero-chips"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4, ease }}
            >
              <li>Kotlin &amp; Jetpack</li>
              <li>Play Store ready</li>
              <li>Wear · TV · Auto</li>
            </motion.ul>
          </motion.div>

          <motion.div
            className="had-hero-media"
            initial={reduce ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease }}
          >
            <Image
              src={page.hero.image}
              alt="Hire Android App Developers"
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 90vw, (max-width: 1200px) 44vw, 620px"
              priority
            />
          </motion.div>
        </div>

        <div className="wrap">
          <div className="hdd-stats had-stats">
            {page.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : 0.45 + i * 0.06, ease }}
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
        <div className="wrap">
          <div className="hdd-split had-intro">
            <Reveal>
              <span className="hdd-sec-badge">{page.intro.eyebrow}</span>
              <h2>{page.intro.title}</h2>
              <p>{page.intro.text}</p>
              <aside className="hdd-aside hdd-aside--lift had-intro-aside">
                <h3>{page.pitch.title}</h3>
                <p>{page.pitch.text}</p>
                <Link href="/contact" className="hdd-btn hdd-btn--primary">
                  Hire Android Developers
                </Link>
              </aside>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="had-intro-media">
                <Image
                  src={page.intro.image}
                  alt="Experienced Android App Developers"
                  width={671}
                  height={630}
                  sizes="(max-width: 900px) 90vw, 40vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block hdd-block--benefits">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.whyPlatform.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.whyPlatform.title}</h2>
              <p className="hdd-sec-lead">{page.whyPlatform.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3 hdd-benefit-grid">
            {page.whyPlatform.items.map((item, i) => (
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
          <Reveal delay={0.12}>
            <div className="hdd-banner">
              <div className="hdd-banner-glow" aria-hidden="true" />
              <div className="hdd-banner-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M11 18h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <div className="hdd-banner-copy">
                <strong>{page.midCta.title}</strong>
                <p>{page.midCta.text}</p>
              </div>
              <div className="hdd-banner-meta" aria-hidden="true">
                <span>Kotlin</span>
                <span>Jetpack</span>
                <span>Play Store ready</span>
              </div>
              <Link href={page.midCta.href} className="hdd-btn hdd-btn--light hdd-banner-btn">
                {page.midCta.button}
              </Link>
            </div>
          </Reveal>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.offerings.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.offerings.title}</h2>
              <p className="hdd-sec-lead">{page.offerings.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3">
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

      <RevealSection className="hdd-mid-cta">
        <div className="wrap hdd-mid-cta-inner">
          <Reveal y={20}>
            <h2>{page.consultCta.title}</h2>
            <p>{page.consultCta.text}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <Link href="/contact" className="hdd-btn hdd-btn--light hdd-btn--pulse">
              {page.consultCta.button}
            </Link>
          </Reveal>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block hdd-block--soft">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.devices.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.devices.title}</h2>
              <p className="hdd-sec-lead">{page.devices.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3 hdd-benefit-grid">
            {page.devices.items.map((item, i) => (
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

      <RevealSection className="hdd-block">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.whyHire.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.whyHire.title}</h2>
              <p className="hdd-sec-lead">{page.whyHire.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3">
            {page.whyHire.items.map((item, i) => (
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

      <RevealSection className="hdd-block hdd-block--benefits">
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
          <Reveal delay={0.1}>
            <div className="hdd-banner hdd-banner--alt">
              <div className="hdd-banner-glow" aria-hidden="true" />
              <div className="hdd-banner-copy">
                <strong>{page.quality.ctaTitle}</strong>
                <p>Work with certified Android specialists who ship clean, tested code.</p>
              </div>
              <Link href="/contact" className="hdd-btn hdd-btn--light hdd-banner-btn">
                {page.quality.button}
              </Link>
            </div>
          </Reveal>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block">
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

      <RevealSection className="hdd-block hdd-block--success">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.models.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.models.title}</h2>
              <p className="hdd-sec-lead">{page.models.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-2 hdd-models">
            {page.models.items.map((m, i) => (
              <article className="hdd-model-card" key={m.title}>
                <span className="hdd-model-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <Link href="/contact" className="hdd-text-link">
                  Inquire Now →
                </Link>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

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

      <IndustriesServe />

      <TestimonialsCarousel />

      <RevealSection className="hdd-block">
        <div className="wrap">
          <div className="hdd-bottom-cta">
            <div className="hdd-bottom-cta-inner">
              <div>
                <h2>Let&apos;s start a new Android project together!</h2>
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
