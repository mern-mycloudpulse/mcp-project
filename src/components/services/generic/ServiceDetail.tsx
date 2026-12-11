'use client';

import { ContactPopupButton } from '@/components/ContactPopupButton';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { getServicePage } from '@/data/services/servicePages';
import { servicesCategoryCtaImage, servicesCategoryCtaImageAlt } from '@/data/services/servicesCategoryCta';
import shared from '@/components/services/shared/ServiceExperiencePage.module.scss';
import '@/styles/service-detail.scss';

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Glyph({ index = 0 }: { index?: number }) {
  const shapes = [
    <path key="a" d="M6 18V8a2 2 0 0 1 2-2h8M10 18h8V10M14 6h4v4" />,
    <path key="b" d="M5 12h14M12 5v14M7 7l10 10M17 7 7 17" />,
    <path key="c" d="M4 17 9 7l4 8 3-5 4 7M6 20h12" />,
    <path key="d" d="M5 6h14v12H5zM8 9h8M8 13h5M8 16h7" />,
    <g key="e"><circle cx="12" cy="12" r="7" /><path d="M12 8v8M8 12h8" /></g>,
    <path key="f" d="m5 12 4-4 4 4 6-6M15 6h4v4M5 18h14" />,
  ];
  return <svg viewBox="0 0 24 24" aria-hidden="true">{shapes[index % shapes.length]}</svg>;
}

export function ServiceDetail({ slug }: { slug: string }) {
  const page = getServicePage(slug);
  if (!page) notFound();

  return (
    <div className={`sdp ${shared.page}`}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: page.title, path: `/${page.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <JsonLd data={serviceJsonLd(page.title, page.seoDescription, `${SITE_URL}/${page.slug}`)} />

      {/* Unique hero + stats — leave as-is */}
      <section className="sdp-hero">
        <div className="wrap sdp-hero-grid">
          <div className="sdp-hero-copy">
            <nav className="sdp-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">Services</Link>
              <span>/</span>
              <span>{page.navLabel}</span>
            </nav>
            <p className="sdp-eyebrow">MyCloudPulse Services</p>
            <h1>{page.hero}</h1>
            <p className="sdp-lead">{page.lead}</p>
            <div className="sdp-hero-actions">
              <ContactPopupButton className="sdp-btn sdp-btn--primary">Contact Us</ContactPopupButton>
              <Link href="/portfolio" className="sdp-btn sdp-btn--ghost">View Case Studies</Link>
            </div>
            <div className="sdp-stats">
              {page.highlights.map((h) => (
                <div key={h.label}>
                  <strong>{h.value}</strong>
                  <span>{h.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="sdp-hero-media">
            <Image src={page.image} alt="" fill sizes="(max-width: 900px) 100vw, 520px" priority unoptimized />
          </div>
        </div>
      </section>

      <section className={shared.section}>
        <div className={shared.container}>
          <div className={shared.heading}>
            <span>Why Choose Us</span>
            <h2>Benefits that compound for your product and team</h2>
          </div>
          <div className={shared.featureGrid}>
            {page.benefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 0.05}>
                <article className={shared.featureCard}>
                  <div className={shared.icon}><Glyph index={i} /></div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${shared.section} ${shared.soft}`}>
        <div className={shared.container}>
          <div className={shared.heading}>
            <span>What We Deliver</span>
            <h2>Services tailored to your roadmap</h2>
          </div>
          <div className={shared.featureGrid}>
            {page.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 0.05}>
                <article className={shared.featureCard}>
                  <div className={shared.icon}><Glyph index={i + 2} /></div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={shared.section}>
        <div className={shared.container}>
          <div className={`${shared.heading} ${shared.center}`}>
            <span>How We Work</span>
            <h2>A clear path from brief to delivery</h2>
          </div>
          <div className={shared.processGrid}>
            {page.process.map((step, i) => (
              <Reveal key={step.num} delay={(i % 4) * 0.05}>
                <article className={shared.processCard}>
                  <span>{step.num}</span>
                  <div className={shared.icon}><Glyph index={i} /></div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={shared.faq} aria-labelledby={`${page.slug}-faq-title`}>
        <div className={shared.container}>
          <div className={shared.faqGrid}>
            <div className={shared.faqHead}>
              <h2 id={`${page.slug}-faq-title`}>What to know before starting</h2>
            </div>
            <div className={shared.faqList}>
              {page.faqs.map((f) => (
                <details key={f.q} name={`${page.slug}-faq`}>
                  <summary>
                    <h3>{f.q}</h3>
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CaseStudyIndustryCta
        id={`${page.slug}-cta`}
        titleId={`${page.slug}-cta-title`}
        eyebrow="Ready for what's next?"
        title={page.ctaTitle}
        description={page.ctaText}
        buttonLabel="Start the Conversation"
        image={servicesCategoryCtaImage}
        imageAlt={servicesCategoryCtaImageAlt}
      />
    </div>
  );
}
