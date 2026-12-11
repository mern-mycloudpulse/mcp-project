'use client';

import { notFound } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { Banner } from '@/components/Banner';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { getService } from '@/data/services/services';
import { servicesCategoryCtaImage, servicesCategoryCtaImageAlt } from '@/data/services/servicesCategoryCta';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import shared from '@/components/services/shared/ServiceExperiencePage.module.scss';

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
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
  ];
  return <svg viewBox="0 0 24 24" aria-hidden="true">{shapes[index % shapes.length]}</svg>;
}

export function ServicePage({ slug }: { slug: string }) {
  const s = getService(slug);
  if (!s) notFound();

  return (
    <div className={shared.page}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: s.title, path: `/${s.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(s.faqs)} />
      <JsonLd data={serviceJsonLd(s.title, s.description, `${SITE_URL}/${s.slug}`)} />

      {/* Unique Banner — leave as-is */}
      <Banner
        title={s.hero}
        text={s.description}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: s.title },
        ]}
      />

      <section className={shared.section}>
        <div className={shared.container}>
          <div className={shared.heading}>
            <span>What We Deliver</span>
            <h2>Services tailored to your roadmap</h2>
          </div>
          <div className={shared.featureGrid}>
            {s.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 0.05}>
                <article className={shared.featureCard}>
                  <div className={shared.icon}><Glyph index={i} /></div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${shared.section} ${shared.soft}`}>
        <div className={shared.container}>
          <div className={shared.heading}>
            <span>Outcomes</span>
            <h2>Results teams expect from this engagement</h2>
          </div>
          <div className={shared.featureGrid}>
            {s.outcomes.map((outcome, i) => (
              <Reveal key={outcome} delay={(i % 3) * 0.05}>
                <article className={shared.featureCard}>
                  <div className={shared.icon}><Glyph index={i + 1} /></div>
                  <h3>{outcome}</h3>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={shared.faq} aria-labelledby={`${s.slug}-faq-title`}>
        <div className={shared.container}>
          <div className={shared.faqGrid}>
            <div className={shared.faqHead}>
              <h2 id={`${s.slug}-faq-title`}>What to know before starting</h2>
            </div>
            <div className={shared.faqList}>
              {s.faqs.map((f) => (
                <details key={f.q} name={`${s.slug}-faq`}>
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
        id={`${s.slug}-cta`}
        titleId={`${s.slug}-cta-title`}
        eyebrow="Ready for what's next?"
        title={`Talk with us about ${s.title.toLowerCase()}`}
        description="Tell us what you are building and we will help shape the next step."
        buttonLabel="Start the Conversation"
        image={servicesCategoryCtaImage}
        imageAlt={servicesCategoryCtaImageAlt}
      />
    </div>
  );
}
