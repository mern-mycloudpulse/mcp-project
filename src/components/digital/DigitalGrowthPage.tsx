import Image from 'next/image';
import Link from 'next/link';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { LifeAt } from '@/components/LifeAt';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { ServiceHero } from '@/components/ServiceHero';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { digitalPracticeNav } from '@/data/digital/nav';
import type { DigitalGrowthContent, DigitalGroup, DigitalTextPart } from '@/data/digital/types';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import styles from './DigitalGrowthPage.module.scss';

const flowIcons = [
  ['M12 21a8.2 8.2 0 1 0 0-16.4A8.2 8.2 0 0 0 12 21Z', 'M12 16.2a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Z', 'M12 13.1a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Z'],
  ['M4 8.2 12 4l8 4.2-8 4.2L4 8.2Z', 'M4 12.2 12 16.4l8-4.2', 'M4 16.2 12 20.4l8-4.2'],
  ['M6.5 5.5h11a2 2 0 0 1 2 2v7.2a2 2 0 0 1-2 2H10l-3.5 2.6V16.7H6.5a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2Z', 'M9 9.2h6', 'M9 12.2h4'],
  ['M11 18.2a6.6 6.6 0 1 0 0-13.2 6.6 6.6 0 0 0 0 13.2Z', 'M15.8 15.8 20.4 20.4'],
  ['M4 16.5 9.2 11l3.1 3.2L20 6.5', 'M15.5 6.5H20V11'],
  ['M12 3.2 13.4 8.4 18.8 9.2 14.6 12.6 15.8 18 12 15.2 8.2 18 9.4 12.6 5.2 9.2 10.6 8.4 12 3.2Z'],
];

function RichParagraph({ parts }: { parts: DigitalTextPart[] }) {
  return <p>{parts.map((part, index) => {
    const content = part.strong ? <strong>{part.text}</strong> : part.text;
    return part.href ? <a href={part.href} target="_blank" rel="noopener noreferrer" key={`${part.text}-${index}`}>{content}</a> : <span key={`${part.text}-${index}`}>{content}</span>;
  })}</p>;
}

function FlowIcon({ index }: { index: number }) {
  const paths = flowIcons[index % flowIcons.length];
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

function Flow({ items, columns, enhancedMotion = false }: { items: DigitalGroup['items']; columns: 3 | 4; enhancedMotion?: boolean }) {
  return (
    <ol className={styles.flow} data-cols={columns}>
      {items.map((item, index) => (
        <li
          key={item.title}
          data-reveal={enhancedMotion ? 'up' : undefined}
          data-reveal-delay={enhancedMotion ? (index % columns) * 70 : undefined}
        >
          <article>
            <span className={styles.flowIcon}>
              <FlowIcon index={index} />
            </span>
            <h3>{item.title}</h3>
            {item.text ? <p>{item.text}</p> : null}
            {item.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </article>
          {index < items.length - 1 ? (
            <span className={styles.flowArrow} aria-hidden="true">
              <svg viewBox="0 0 28 14">
                <path d="M0 5.2h16.5V8.8H0V5.2Z" />
                <path d="M15.2 0 28 7 15.2 14V0Z" />
              </svg>
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

function ProcessGlyph({ index }: { index: number }) {
  const icons = [
    <g key="a"><path d="M6.5 18h10.8a3.7 3.7 0 0 0 .4-7.4A6 6 0 0 0 6.2 9a4.5 4.5 0 0 0 .3 9Z" /><path d="M9 14h6M12 11v6" /></g>,
    <g key="b"><path d="m4 8 8-4 8 4-8 4-8-4Z" /><path d="m4 12 8 4 8-4M4 16l8 4 8-4" /></g>,
    <g key="c"><path d="M12 3 5 6v5c0 4.8 3 8 7 10 4-2 7-5.2 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></g>,
    <g key="d"><circle cx="6" cy="6" r="2" /><circle cx="18" cy="7" r="2" /><circle cx="12" cy="18" r="2" /><path d="m8 7 8 0M7.5 8l3.5 8M16.5 9 13 16" /></g>,
    <g key="e"><path d="M5 20V10M12 20V4M19 20v-7" /><path d="M3 20h18" /></g>,
    <g key="f"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" /></g>,
  ];
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {icons[index % icons.length]}
    </svg>
  );
}

function ProcessSteps({ items, enhancedMotion = false }: { items: DigitalGroup['items']; enhancedMotion?: boolean }) {
  return (
    <div className={styles.processGrid}>
      {items.map((item, index) => (
        <div
          key={item.title}
          className={styles.processItem}
          data-reveal={enhancedMotion ? 'up' : undefined}
          data-reveal-delay={enhancedMotion ? (index % 3) * 70 : undefined}
        >
          <article className={styles.processCard}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div className={styles.processIcon}>
              <ProcessGlyph index={index} />
            </div>
            <h3>{item.title}</h3>
            {item.text ? <p>{item.text}</p> : null}
            {item.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </article>
        </div>
      ))}
    </div>
  );
}

function Group({ group, headingId, enhancedMotion = false }: { group: DigitalGroup; headingId: string; enhancedMotion?: boolean }) {
  const tone = group.tone === 'soft' ? styles.soft : '';
  const columns = styles[`cols${group.columns ?? (group.variant === 'why' ? 2 : 3)}`];

  if (group.variant === 'why-analytics') {
    return (
      <section className={`${styles.section} ${styles.whyAnalyticsSection}`} aria-labelledby={headingId}>
        <div className={`wrap ${styles.whyAnalyticsGrid}`}>
          <div className={styles.whyAnalyticsCopy}>
            <div className={styles.sectionHead}>
              {group.eyebrow ? <p className={styles.eyebrow} data-reveal={enhancedMotion ? 'up' : undefined}>{group.eyebrow}</p> : null}
              <h2 id={headingId} data-reveal={enhancedMotion ? 'up' : undefined} data-reveal-delay={enhancedMotion ? 55 : undefined}>{group.title}</h2>
            </div>
            {group.paragraphs?.length ? (
              <div className={styles.whyAnalyticsCard} data-reveal={enhancedMotion ? 'left' : undefined} data-reveal-delay={enhancedMotion ? 100 : undefined}>
                {group.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            ) : group.richParagraphs?.length ? (
              <div className={styles.whyAnalyticsCard} data-reveal={enhancedMotion ? 'left' : undefined} data-reveal-delay={enhancedMotion ? 100 : undefined}>
                {group.richParagraphs.map((paragraph, index) => <RichParagraph parts={paragraph} key={index} />)}
              </div>
            ) : null}
          </div>

          {group.image ? (
            <figure className={styles.whyAnalyticsVisual} data-reveal={enhancedMotion ? 'right' : undefined} data-reveal-delay={enhancedMotion ? 90 : undefined}>
              <div className={styles.analyticsImage}>
                <Image
                  src={group.image}
                  alt={group.imageAlt ?? ''}
                  width={700}
                  height={560}
                  sizes="(max-width: 880px) 100vw, 38vw"
                  unoptimized
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={styles.analyticsMetric} aria-hidden="true">
                <span>Organic visibility</span>
                <strong>Growth</strong>
                <small>Measured over time</small>
              </div>
            </figure>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className={`${styles.section} ${tone}`} aria-labelledby={headingId}>
      <div className="wrap">
        <div className={styles.sectionHead}>
          {group.eyebrow ? <p className={styles.eyebrow} data-reveal={enhancedMotion ? 'up' : undefined}>{group.eyebrow}</p> : null}
          <h2 id={headingId} data-reveal={enhancedMotion ? 'up' : undefined} data-reveal-delay={enhancedMotion ? 55 : undefined}>{group.title}</h2>
          {group.lead ? <p data-reveal={enhancedMotion ? 'up' : undefined} data-reveal-delay={enhancedMotion ? 100 : undefined}>{group.lead}</p> : null}
        </div>

        {group.paragraphs?.length ? (
          <div className={styles.sectionProse} data-reveal={enhancedMotion ? 'up' : undefined} data-reveal-delay={enhancedMotion ? 110 : undefined}>
            {group.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        ) : null}

        {group.variant === 'chips' ? (
          <div className={styles.chipTray}>
            <ul className={styles.chips}>
              {group.items.map((item, index) => (
                <li key={item.title} data-reveal={enhancedMotion ? 'scale' : undefined} data-reveal-delay={enhancedMotion ? (index % 4) * 60 : undefined}>{item.title}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {group.variant === 'list' ? (
          <ul className={styles.plainList}>
            {group.items.map((item, index) => (
              <li
                key={item.title}
                data-reveal={enhancedMotion ? 'up' : undefined}
                data-reveal-delay={enhancedMotion ? (index % 6) * 45 : undefined}
              >
                {item.title}
              </li>
            ))}
          </ul>
        ) : null}

        {group.variant === 'process' ? (
          <ProcessSteps items={group.items} enhancedMotion={enhancedMotion} />
        ) : null}

        {group.variant === 'journey' ? (
          <Flow items={group.items} columns={4} enhancedMotion={enhancedMotion} />
        ) : null}

        {group.variant === 'cards' || group.variant === 'why' ? (
          <div className={`${styles.cards} ${columns}`}>
            {group.items.map((item, index) => {
              const body = (
                <>
                  <h3>{item.title}</h3>
                  {item.text ? <p>{item.text}</p> : null}
                  {item.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {item.points?.length ? (
                    <ul>
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                  {item.href ? <span className={styles.more}>Explore</span> : null}
                </>
              );
              return item.href ? (
                <Link key={item.title} href={item.href} className={styles.card} data-reveal={enhancedMotion ? 'up' : undefined} data-reveal-delay={enhancedMotion ? (index % (group.columns ?? 3)) * 70 : undefined}>
                  {body}
                </Link>
              ) : (
                <article key={item.title} className={styles.card} data-reveal={enhancedMotion ? 'up' : undefined} data-reveal-delay={enhancedMotion ? (index % (group.columns ?? 3)) * 70 : undefined}>
                  {body}
                </article>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function DigitalGrowthPage({ page }: { page: DigitalGrowthContent }) {
  const related = digitalPracticeNav.filter((item) => item.href !== page.path);
  const showDefaultSupplemental = page.showSupplemental !== false;
  const enhancedMotion = page.compactSpacing === true;

  return (
    <div
      className={`${styles.page} ${page.compactSpacing ? styles.compactSpacing : ''}`}
      data-scroll-reveal-scope={enhancedMotion ? '' : undefined}
      data-enhanced-motion={enhancedMotion ? '' : undefined}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Digital Marketing', path: '/digital' },
          ...(page.path === '/digital' ? [] : [{ name: page.hero.eyebrow ?? page.hero.title, path: page.path }]),
        ])}
      />
      <JsonLd data={serviceJsonLd(page.hero.title, page.seoDescription, `${SITE_URL}${page.path}`)} />
      <JsonLd data={faqJsonLd(page.faqs)} />

      <ServiceHero
        className={styles.hero}
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={
          page.hero.descriptionParagraphs?.length
            ? (
              <>
                {page.hero.descriptionParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </>
            )
            : page.hero.description
        }
        videoSrc={page.hero.videoSrc}
        posterImage={page.hero.posterImage ?? page.hero.backgroundImage}
        backgroundImage={page.hero.backgroundImage}
        backgroundPosition={page.hero.backgroundPosition}
        contentWidth="760px"
        primaryCta={{ label: page.hero.cta, href: '#contact' }}
        revealOnLoad={enhancedMotion}
        unoptimizedImage
      />

      {page.showClientLogos !== false ? <ClientLogosMarquee /> : null}

      <section className={styles.section} aria-labelledby="digital-intro-title">
        <div className={`wrap ${styles.split}`}>
          <div className={styles.prose} data-reveal={enhancedMotion ? 'left' : undefined}>
            <p className={styles.eyebrow}>{page.intro.eyebrow}</p>
            <h2 id="digital-intro-title">{page.intro.title}</h2>
            {page.intro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {page.intro.points?.length ? (
              <ul>
                {page.intro.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
          </div>
          <figure className={styles.visual} data-reveal={enhancedMotion ? 'right' : undefined} data-reveal-delay={enhancedMotion ? 80 : undefined}>
            <Image
              src={page.intro.image}
              alt={page.intro.imageAlt}
              width={720}
              height={560}
              sizes="(max-width: 900px) 100vw, 46vw"
              unoptimized
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      {page.groups.map((group, index) => (
        <Group key={group.title} group={group} headingId={`digital-group-${index}`} enhancedMotion={enhancedMotion} />
      ))}

      {page.showRelated !== false ? (
        <section className={`${styles.section} ${styles.soft}`} aria-labelledby="digital-related-title">
          <div className="wrap">
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>Digital growth</p>
              <h2 id="digital-related-title">Explore the rest of the practice</h2>
            </div>
            <div className={`${styles.cards} ${styles.cols3}`}>
              {related.map((item) => (
                <Link key={item.href} href={item.href} className={styles.card}>
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                  <span className={styles.more}>Explore</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className={`${styles.section} ${styles.faqSection}`} aria-labelledby="digital-faq-title">
        <div className={`wrap ${styles.faqGrid}`}>
          <div data-reveal={enhancedMotion ? 'up' : undefined}>
            <h2 id="digital-faq-title">{page.faqIntro?.title ?? 'Frequently Asked Questions'}</h2>
          </div>
          <div className={styles.faqList}>
            {page.faqs.map((faq, index) => (
              <details
                key={faq.q}
                name="digital-faq"
                data-reveal={enhancedMotion ? 'up' : undefined}
                data-reveal-delay={enhancedMotion ? (index % 4) * 55 : undefined}
              >
                <summary>
                  <h3>{faq.q}</h3>
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CaseStudyIndustryCta
        id="digital-close"
        titleId="digital-close-title"
        eyebrow={page.closing.eyebrow ?? "Ready for what's next?"}
        title={page.closing.title}
        description={page.closing.paragraphs[0]}
        buttonLabel={page.closing.cta}
        image={page.closing.image}
        imageAlt={page.closing.imageAlt}
      />

      {page.showTestimonials === true || showDefaultSupplemental ? (
        <TestimonialsCarousel
          compactSpacing={page.compactSpacing}
          heading={page.testimonialHeading}
          scrollReveal={enhancedMotion}
        />
      ) : null}
      {showDefaultSupplemental ? (
        <>
          <LifeAt title="Life @ MyCloudPulse" />
        </>
      ) : null}
    </div>
  );
}
