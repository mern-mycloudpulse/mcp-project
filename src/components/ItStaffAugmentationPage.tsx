'use client';

import '@/styles/it-staff-augmentation.scss';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { itStaffAugmentationPage as page } from '@/data/itStaffAugmentation';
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

type WhyIconType = (typeof page.whyUs.items)[number]['icon'];

function WhyIcon({ type }: { type: WhyIconType }) {
  const paths: Record<WhyIconType, ReactNode> = {
    proven: <><path d="M12 3 14.7 5l3.3.2.2 3.3L20 11l-1.8 2.5-.2 3.3-3.3.2L12 19l-2.7-2-3.3-.2-.2-3.3L4 11l1.8-2.5.2-3.3L9.3 5 12 3Z" /><path d="m9 11 2 2 4-4" /><path d="m9 18-1 3 4-1.5L16 21l-1-3" /></>,
    talent: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2H3Z" /><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14a5 5 0 0 1 3 4.6V20h-3" /></>,
    flexible: <><path d="M4 7h16M4 17h16" /><circle cx="9" cy="7" r="2" fill="white" /><circle cx="15" cy="17" r="2" fill="white" /></>,
    client: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    quality: <><path d="M5 18a9 9 0 1 1 14 0" /><path d="m12 13 4-4" /><circle cx="12" cy="13" r="1.5" fill="white" /><path d="M8 21h8" /></>,
    pricing: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5c-.7-1-2-1.5-3.5-1.5-1.9 0-3.5.8-3.5 2.5 0 3.5 7 1.5 7 5 0 1.7-1.6 2.5-3.5 2.5-1.5 0-2.8-.5-3.5-1.5M12 5v14" /></>,
  };

  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

export function ItStaffAugmentationPage() {
  const reduce = useReducedMotion();

  return (
    <div className="hdd isa">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={serviceJsonLd(page.navLabel, page.seoDescription, `${SITE_URL}/${page.slug}`)} />

      <section className="hdd-hero isa-hero">
        <div className="isa-hero-orb" aria-hidden="true" />
        <div className="wrap isa-hero-grid">
          <motion.div
            className="hdd-hero-copy isa-hero-copy"
            initial={reduce ? false : { opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease }}
          >
            <nav className="hdd-crumbs isa-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">Services</Link>
              <span>/</span>
              <span>{page.navLabel}</span>
            </nav>
            <motion.p
              className="hdd-eyebrow isa-eyebrow"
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
            <motion.ul
              className="isa-hero-chips"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4, ease }}
            >
              <li>Dedicated team</li>
              <li>Time &amp; material</li>
              <li>Project based</li>
            </motion.ul>
          </motion.div>

          <motion.div
            className="isa-hero-media"
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease }}
          >
            <Image
              src={page.hero.background}
              alt="Remote software engineers collaborating through code and sprint delivery tools"
              width={1536}
              height={1024}
              sizes="(max-width: 900px) 90vw, (max-width: 1200px) 45vw, 620px"
              priority
              className="isa-hero-photo"
            />
          </motion.div>
        </div>

        <div className="wrap">
          <div className="hdd-stats isa-stats">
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

      <RevealSection className="hdd-block">
        <div className="wrap hdd-split">
          <Reveal>
            <span className="hdd-sec-badge">{page.intro.eyebrow}</span>
            <h2>{page.intro.title}</h2>
            <p>{page.intro.text}</p>
            <p className="hdd-muted">{page.pitch.text}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <aside className="hdd-aside hdd-aside--lift">
              <div className="isa-aside-ico" aria-hidden="true">
                <Image src={page.hero.image} alt="" width={72} height={72} unoptimized />
              </div>
              <h3>{page.intro.asideTitle}</h3>
              <p>{page.intro.asideText}</p>
              <Link href="/contact" className="hdd-btn hdd-btn--primary">
                Connect With Us
              </Link>
            </aside>
          </Reveal>
        </div>
      </RevealSection>

      <RevealSection className="hdd-block hdd-block--benefits">
        <div className="wrap">
          <Reveal>
            <div className="hdd-sec-head">
              <span className="hdd-sec-badge">{page.experts.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.experts.title}</h2>
              <p className="hdd-sec-lead">{page.experts.lead}</p>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-3 hdd-benefit-grid">
            {page.experts.items.map((item, i) => (
              <article className="hdd-benefit-card" key={item.title}>
                <div className="hdd-benefit-top">
                  <span className="hdd-benefit-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="hdd-benefit-ico" aria-hidden="true">
                    {['◈', '◉', '◇', '▣', '◎', '⬡', '★', '✦', '◆'][i] ?? '●'}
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
          <StaggerGrid className="hdd-grid-2">
            {page.benefits.items.map((item, i) => (
              <article className="hdd-model-card" key={item.title}>
                <span className="hdd-model-num">{String(i + 1).padStart(2, '0')}</span>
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
              <span className="hdd-sec-badge">{page.needs.eyebrow}</span>
              <h2 className="hdd-sec-title">{page.needs.title}</h2>
              <span className="hdd-sec-rule" aria-hidden="true" />
            </div>
          </Reveal>
          <StaggerGrid className="hdd-grid-2">
            {page.needs.items.map((item, i) => (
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
            {page.whyUs.items.map((item) => (
              <article className="hdd-benefit-card isa-why-card" key={item.title}>
                <span className="isa-why-ico" aria-hidden="true">
                  <WhyIcon type={item.icon} />
                </span>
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
            <h2>Stay Ahead Without Overhiring</h2>
            <p>Augment your team with specialists who deliver from week one—without permanent headcount risk.</p>
          </Reveal>
          <Reveal delay={0.12}>
            <Link href="/contact" className="hdd-btn hdd-btn--light hdd-btn--pulse">
              Request Talent
            </Link>
          </Reveal>
        </div>
      </RevealSection>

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
            {page.process.steps.map((step, i) => (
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
                <h2>Let&apos;s start a new project together!</h2>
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
