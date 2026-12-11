'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { hireDedicatedPage as page } from '@/data/hireDedicated';
import { IndustriesServe } from '@/components/IndustriesServe';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';

const ease = [0.22, 1, 0.36, 1] as const;

function LineIcon({ index }: { index: number }) {
  const paths = [
    'M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4',
    'M5 12.5 9.2 17 19 7M4 4h16v16H4z',
    'M12 3 4.5 7v5c0 4.7 3.2 7.6 7.5 9 4.3-1.4 7.5-4.3 7.5-9V7L12 3Z',
    'M4 16 9 11l3 3 7-7M15 7h4v4',
    'M7 4h10v16H7zM10 7h4M10 17h4',
    'M4 7h16v10H4zM8 11h8M8 14h5',
  ];
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={paths[index % paths.length]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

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

export function HireDedicatedPage() {
  const reduce = useReducedMotion();

  return (
    <div className="hdd">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={serviceJsonLd(page.navLabel, page.seoDescription, `${SITE_URL}/${page.slug}`)} />
      <JsonLd data={faqJsonLd([...page.faqs])} />

      {/* Hero */}
      <section className="hdd-hero">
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
            className="hdd-hero-media"
            initial={reduce ? false : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease }}
          >
            <Image src={page.hero.image} alt="" fill sizes="(max-width:900px) 100vw, 520px" priority />
            <span className="hdd-hero-glow" aria-hidden="true" />
            <div className="hdd-talent-card">
              <span>Team match</span>
              <strong>Profiles shortlisted around your stack</strong>
              <div aria-hidden="true"><i>AI</i><i>FS</i><i>QA</i><i>+8</i></div>
            </div>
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
        <div className="wrap hdd-split">
          <Reveal>
            <h2>{page.intro.title}</h2>
            <p>{page.intro.text}</p>
          </Reveal>
          <Reveal delay={0.12} y={36}>
            <aside className="hdd-aside hdd-aside--lift">
              <h3>{page.pitch.title}</h3>
              <p>{page.pitch.text}</p>
              <Link href="/contact" className="hdd-btn hdd-btn--primary">
                Inquire Now
              </Link>
            </aside>
          </Reveal>
        </div>
      </RevealSection>

      {/* Expertise */}
      <RevealSection className="hdd-block hdd-expertise">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head hdd-sec-head--wide">
              <span className="hdd-sec-badge hdd-sec-badge--ghost">{page.expertise.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.expertise.title}</h2>
              <p className="hdd-sec-lead">{page.expertise.lead}</p>
            </div>
          </Reveal>
          <StaggerGrid className="hdd-expertise-grid">
            {page.expertise.items.map((item, index) => (
              <article className="hdd-expertise-card" key={item.title}>
                <span className="hdd-expertise-icon"><LineIcon index={index} /></span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* Benefits */}
      <RevealSection className="hdd-block hdd-block--benefits">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.benefits.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.benefits.title}</h2>
              <p className="hdd-sec-lead">{page.benefits.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3 hdd-benefit-grid">
            {page.benefits.items.map((item, i) => (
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
          <Reveal delay={0.15}>
            <div className="hdd-banner">
              <div className="hdd-banner-glow" aria-hidden="true" />
              <div className="hdd-banner-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3l2.2 4.6L19 8.3l-3.5 3.4.8 4.8L12 14.2 7.7 16.5l.8-4.8L5 8.3l4.8-.7L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="hdd-banner-copy">
                <strong>Drive Innovation Through Dedicated Team</strong>
                <p>Get vetted engineers who ship with your process from day one.</p>
              </div>
              <div className="hdd-banner-meta" aria-hidden="true">
                <span>Global talent</span>
              </div>
              <Link href="/contact" className="hdd-btn hdd-btn--light hdd-banner-btn">
                Inquire Now
              </Link>
            </div>
          </Reveal>
        </div>
      </RevealSection>

      {/* Why us */}
      <RevealSection className="hdd-block hdd-block--why">
        <div className="wrap">
          <div className="hdd-why">
            <Reveal className="hdd-why-copy">
              <span className="hdd-sec-badge">{page.whyUs.eyebrow}</span>
              <h2>{page.whyUs.title}</h2>
              <p>{page.whyUs.lead}</p>
              <p className="hdd-muted">{page.whyUs.aside}</p>
              <Link href="/contact" className="hdd-btn hdd-btn--primary">
                Talk to Us
              </Link>
            </Reveal>
            <StaggerGrid className="hdd-why-grid">
              {page.whyUs.items.map((item, i) => (
                <article className="hdd-why-card" key={item.title}>
                  <span className="hdd-why-ico" aria-hidden="true">
                    {['◈', '★', '◎', '◇'][i] ?? '●'}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </RevealSection>

      {/* Success + models */}
      <RevealSection className="hdd-block hdd-block--success">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.success.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.success.title}</h2>
              <p className="hdd-sec-lead">{page.success.text}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="hdd-sec-head hdd-sec-head--tight">
              <span className="hdd-sec-badge hdd-sec-badge--ghost">{page.models.eyebrow}</span>
              <h3 className="hdd-sec-title hdd-sec-title--sm">{page.models.title}</h3>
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

      {/* Craft */}
      <RevealSection className="hdd-block">
        <div className="wrap">
          <div className="hdd-split">
            <Reveal>
              <h2>{page.craft.title}</h2>
              <p>{page.craft.text}</p>
            </Reveal>
            <StaggerGrid className="hdd-grid-1">
              {page.craft.items.map((item) => (
                <article className="hdd-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </RevealSection>

      {/* Mid CTA */}
      <RevealSection className="hdd-mid-cta">
        <div className="wrap hdd-mid-cta-inner">
          <Reveal y={20}>
            <h2>{page.midCta.title}</h2>
            <p>{page.midCta.text}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <Link href={page.midCta.href} className="hdd-btn hdd-btn--light hdd-btn--pulse">
              {page.midCta.button}
            </Link>
          </Reveal>
        </div>
      </RevealSection>

      {/* Factors */}
      <RevealSection className="hdd-block">
        <div className="wrap">
          <Reveal>
            <h2 className="hdd-center-title">{page.factors.title}</h2>
            <p className="hdd-center-lead">{page.factors.lead}</p>
          </Reveal>
          <StaggerGrid className="hdd-grid-3">
            {page.factors.items.map((item) => (
              <article className="hdd-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </StaggerGrid>
          <Reveal delay={0.1}>
            <div className="hdd-banner hdd-banner--alt">
              <div className="hdd-banner-glow" aria-hidden="true" />
              <div className="hdd-banner-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M8 7h8M8 12h8M8 17h5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
              <div className="hdd-banner-copy">
                <strong>Hire Dedicated Programmers</strong>
                <p>Start with a short trial, then scale the team as your roadmap grows.</p>
              </div>
              <div className="hdd-banner-meta" aria-hidden="true">
                <span>Flexible hiring</span>
                <span>Fast onboarding</span>
              </div>
              <Link href="/contact" className="hdd-btn hdd-btn--light hdd-banner-btn">
                Start Now
              </Link>
            </div>
          </Reveal>
        </div>
      </RevealSection>

      {/* Process */}
      <RevealSection className="hdd-block hdd-block--soft">
        <div className="wrap">
          <Reveal>
            <h2 className="hdd-center-title">{page.process.title}</h2>
          </Reveal>
          <div className="hdd-process">
            {page.process.steps.map((step, i) => (
              <motion.article
                key={step.num}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.12, ease }}
                whileHover={reduce ? undefined : { y: -5 }}
              >
                <motion.span
                  initial={reduce ? false : { scale: 0.7, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: reduce ? 0 : 0.1 + i * 0.12, ease }}
                >
                  {step.num}
                </motion.span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.article>
            ))}
          </div>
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

      {/* Industries — shared with the homepage */}
      <IndustriesServe />

      {/* Testimonials — shared across the website */}
      <TestimonialsCarousel />

      {/* FAQs */}
      <RevealSection className="hdd-block hdd-faq">
        <div className="wrap hdd-faq-grid">
          <Reveal className="hdd-faq-copy">
            <span className="hdd-sec-badge hdd-sec-badge--ghost">Hiring FAQs</span>
            <h2>What teams ask before hiring dedicated developers</h2>
            <p>Clear answers on selection, onboarding, collaboration, security, and flexible team scaling.</p>
            <Link href="/contact" className="hdd-btn hdd-btn--primary">Discuss your requirements</Link>
          </Reveal>
          <div className="hdd-faq-list">
            {page.faqs.map((faq, index) => (
              <details key={faq.q} open={index === 0}>
                <summary>{faq.q}<span aria-hidden="true">+</span></summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Bottom CTA */}
      <RevealSection className="hdd-bottom-cta">
        <Reveal>
          <div className="wrap hdd-bottom-cta-inner">
            <div>
              <h2>Let&apos;s start a new project together!</h2>
              <p>Reach out and we will get in touch within 24 hours.</p>
            </div>
            <Link href="/contact" className="hdd-btn hdd-btn--primary hdd-btn--pulse">
              Contact Us
            </Link>
          </div>
        </Reveal>
      </RevealSection>
    </div>
  );
}
