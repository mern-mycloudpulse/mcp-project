'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { type ReactNode } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { clientTestimonialsPage as page } from '@/data/about/clientTestimonialsPage';
import { testimonials } from '@/data/testimonials';
import { ServiceHero } from '@/components/ServiceHero';
import { LifeAt } from '@/components/LifeAt';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { aboutCategoryCtaImage, aboutCategoryCtaImageAlt } from '@/data/about/aboutCta';

const ease = [0.22, 1, 0.36, 1] as const;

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

function Stars() {
  return (
    <span className="rv-stars" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2.6l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.8 6.6 19.4l1-6.1L3.2 9l6.1-.9L12 2.6z"
          />
        </svg>
      ))}
    </span>
  );
}

function initials(name: string) {
  const parts = name.split(' ').filter((part) => part && part !== '&');
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

type Story = (typeof page.stories)[number] & { image?: string };

function ClientFace({ name, image, large = false }: { name: string; image?: string; large?: boolean }) {
  const className = large ? 'rv-avatar rv-avatar--lg' : 'rv-avatar';
  if (image) {
    return (
      <Image
        className={className}
        src={image}
        alt=""
        width={large ? 88 : 52}
        height={large ? 88 : 52}
        unoptimized
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <span className={className} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

function StoryCard({ story, lead = false }: { story: Story; lead?: boolean }) {
  return (
    <article className={lead ? 'rv-review rv-review--lead' : 'rv-review'}>
      <header className="rv-who">
        <ClientFace name={story.name} image={story.image} large={lead} />
        <div>
          <strong>{story.name}</strong>
          <span>{story.role}</span>
          {lead ? <Stars /> : null}
        </div>
        {lead ? null : <Stars />}
      </header>
      <div className="rv-review-body">
        <blockquote>
          <p id={lead ? 'reviews-featured-title' : undefined}>
            {lead ? (
              <span className="rv-q" aria-hidden="true">
                “
              </span>
            ) : null}
            {story.quote}
            {lead ? (
              <span className="rv-q" aria-hidden="true">
                ”
              </span>
            ) : null}
          </p>
        </blockquote>
        <p className="rv-story-note">{story.note}</p>
        <p className="rv-project">{story.project}</p>
      </div>
    </article>
  );
}

export function ClientTestimonialsPage() {
  const [featured, ...stories] = page.stories;

  return (
    <div className="ab-page rv">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />

      <ServiceHero
        className="ab-svc-hero"
        headingId="reviews-hero-title"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.lead}
        backgroundImage={page.hero.image}
        posterImage={page.hero.image}
        backgroundPosition="68% center"
        contentWidth="760px"
        overlayGradient="linear-gradient(90deg, #071426 0%, rgba(8, 22, 43, 0.92) 36%, rgba(8, 22, 43, 0.45) 62%, rgba(8, 22, 43, 0.2) 100%)"
        primaryCta={{ label: page.hero.cta.label, action: 'contact-popup' }}
      />

      <div className="hdd">
        <section className="hdd-block rv-letters" aria-labelledby="reviews-featured-title">
          <div className="wrap">
            <Reveal>
              <StoryCard story={featured} lead />
            </Reveal>

            <div className="rv-story-grid">
              {stories.map((story) => (
                <Reveal key={story.name} className="rv-story-slot">
                  <StoryCard story={story} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="hdd-block hdd-block--soft" aria-labelledby="reviews-platforms-title">
          <div className="wrap">
            <Reveal>
              <div className="hdd-sec-head rv-head">
                <span className="hdd-sec-badge">Published reviews</span>
                <h2 id="reviews-platforms-title" className="hdd-sec-title">
                  Trusted across leading review platforms
                </h2>
              </div>
            </Reveal>
            <div className="rv-platforms">
              {page.platforms.map((platform) => (
                <article className="rv-platform" key={platform.name}>
                  <Image
                    className="rv-platform-badge"
                    src={platform.badge}
                    alt=""
                    width={96}
                    height={96}
                    unoptimized
                    loading="lazy"
                    decoding="async"
                  />
                  <h3>{platform.name}</h3>
                  <p>{platform.text}</p>
                  {platform.href ? (
                    <a href={platform.href} target="_blank" rel="noreferrer">
                      View reviews <CtaArrowIcon />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="hdd-block" aria-labelledby="reviews-goodfirms-title">
          <div className="wrap">
            <Reveal>
              <div className="hdd-sec-head rv-head">
                <span className="hdd-sec-badge">GoodFirms</span>
                <h2 id="reviews-goodfirms-title" className="hdd-sec-title">
                  Reviews clients published on GoodFirms
                </h2>
              </div>
            </Reveal>
            <div className="rv-goodfirms">
              {testimonials.map((review) => (
                <Reveal key={review.name + review.title}>
                  <article className="rv-gf">
                    <header>
                      <ClientFace name={review.name} image={review.image} />
                      <div>
                        <strong>{review.name}</strong>
                        {review.role ? <span>{review.role}</span> : null}
                      </div>
                      <Stars />
                    </header>
                    <h3>{review.title}</h3>
                    <p>{review.excerpt}</p>
                    <footer>
                      <span>{review.date}</span>
                      <a href={review.reviewUrl} target="_blank" rel="noreferrer">
                        Read on GoodFirms <CtaArrowIcon />
                      </a>
                    </footer>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="hdd-block hdd-block--soft" aria-labelledby="reviews-industries-title">
          <div className="wrap">
            <Reveal>
              <div className="hdd-sec-head rv-head">
                <span className="hdd-sec-badge">{page.industries.eyebrow}</span>
                <h2 id="reviews-industries-title" className="hdd-sec-title">
                  {page.industries.title}
                </h2>
              </div>
            </Reveal>
            <ul className="ab-tech-list">
              {page.industries.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="hdd-block" aria-labelledby="reviews-values-title">
          <div className="wrap">
            <Reveal>
              <div className="hdd-sec-head rv-head">
                <span className="hdd-sec-badge">{page.values.eyebrow}</span>
                <h2 id="reviews-values-title" className="hdd-sec-title">
                  {page.values.title}
                </h2>
              </div>
            </Reveal>
            <div className="rv-values">
              {page.values.items.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CaseStudyIndustryCta
          openContactPopup
          id="reviews-cta"
          titleId="reviews-cta-title"
          eyebrow={page.cta.eyebrow}
          title={page.cta.title}
          description={page.cta.text}
          buttonLabel={page.cta.button}
          image={aboutCategoryCtaImage}
          imageAlt={aboutCategoryCtaImageAlt}
        />
      </div>

      <LifeAt title="Life @ MyCloudPulse" />
    </div>
  );
}
