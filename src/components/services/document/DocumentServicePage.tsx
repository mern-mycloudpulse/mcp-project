'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { AiDevelopmentServicesSection } from '@/components/AiDevelopmentServicesSection';
import { AiServiceReferenceHero } from '@/components/AiServiceReferenceHero';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { IndustryTechStack } from '@/components/industries/shared/IndustryTechStack';
import { LazyMount } from '@/components/LazyMount';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import type { IndustryStackGroup } from '@/data/industries/industryPageTypes';
import type { DocumentParagraph, DocumentServicePageData } from '@/data/services/documentServicePages';
import { servicesCategoryCtaImage, servicesCategoryCtaImageAlt } from '@/data/services/servicesCategoryCta';
import { technologyWebpLogoKeys } from '@/data/technologyWebpLogos';
import styles from '@/components/services/shared/ServiceExperiencePage.module.scss';

type ContentGroup = { title: string; paragraphs: string[]; bullets: string[] };
type ContentSection = { title: string; paragraphs: string[]; groups: ContentGroup[]; subheading?: string };

const industryImages: Record<string, string> = {
  healthcare: '/images/industries/cards/healthcare.webp', banking: '/images/industries/cards/finance.webp', finance: '/images/industries/cards/finance.webp', fintech: '/images/industries/cards/finance.webp',
  retail: '/images/industries/cards/retail.webp', ecommerce: '/images/industries/cards/ecommerce.webp', manufacturing: '/images/industries/cards/manufacturing.webp', logistics: '/images/industries/cards/logistics.webp', transportation: '/images/industries/cards/logistics.webp',
  education: '/images/industries/cards/education.webp', estate: '/images/industries/cards/real-estate.webp', travel: '/images/industries/cards/travel.webp', hospitality: '/images/industries/cards/travel.webp', media: '/images/industries/cards/entertainment.webp', entertainment: '/images/industries/cards/entertainment.webp',
  automotive: '/images/industries/cards/automotive.webp', enterprise: '/images/industries/cards/startup.webp', gaming: '/images/industries/cards/gaming.webp', telecom: '/images/industries/cards/telecom.webp', energy: '/images/industries/cards/energy.webp', agriculture: '/images/industries/cards/agriculture.webp', construction: '/images/industries/cards/construction.webp', startup: '/images/industries/cards/startup.webp',
};

function cleanText(value: string) { return value.replace(/(?:\s*Pasted markdown(?:\([^)]*\))?)+\s*$/i, '').trim(); }
function cleanTitle(value: string) { return cleanText(value).replace(/^\d+\.\s*/, '').trim(); }
function itemTitle(value: string) { return cleanText(value).replace(/^\d+[.)]?\s*/, '').trim(); }
const productIndustryImages: Record<string, string> = {
  restaurant: '/images/industries/cards/restaurant.webp', social: '/images/industries/cards/social-media.webp', 'on-demand': '/images/industries/cards/on-demand.webp',
};

function imageForIndustry(title: string, slug?: string) {
  const value = title.toLowerCase();
  const key = Object.keys(industryImages).find((candidate) => value.includes(candidate));
  if (key) return industryImages[key];
  if (slug === 'product-development-services') {
    const extra = Object.keys(productIndustryImages).find((candidate) => value.includes(candidate));
    if (extra) return productIndustryImages[extra];
  }
  return '/images/industries/cards/startup.webp';
}

function parseDocument(paragraphs: DocumentParagraph[], slug?: string) {
  const isSectionHeading = (paragraph: DocumentParagraph) => paragraph.style === 'HEADING_1' || (paragraph.style === 'HEADING_2' && /^\d+\.\s/.test(cleanText(paragraph.text)));
  const firstSection = paragraphs.findIndex((paragraph, index) => index > 0 && isSectionHeading(paragraph));
  const heroTitle = cleanText(paragraphs[0]?.text ?? '');
  const heroContent = paragraphs.slice(1, firstSection < 0 ? paragraphs.length : firstSection);
  const heroDescription = cleanText(heroContent.find((paragraph) => paragraph.style === 'NORMAL_TEXT' && !cleanText(paragraph.text).startsWith('CTA:'))?.text ?? '');
  const heroCta = cleanText(heroContent.find((paragraph) => cleanText(paragraph.text).startsWith('CTA:'))?.text ?? '').replace(/^CTA:\s*/, '') || 'Start Your Project';
  const sections: ContentSection[] = [];
  let section: ContentSection | undefined;
  let group: ContentGroup | undefined;
  for (const paragraph of paragraphs.slice(Math.max(firstSection, 0))) {
    const text = cleanText(paragraph.text);
    if (!text) continue;
    if (paragraph.style === 'HEADING_2' && /Final CTA/i.test(text)) { section = { title: 'Final CTA', paragraphs: [], groups: [] }; sections.push(section); group = undefined; continue; }
    if (section && /Final CTA/i.test(section.title) && /^HEADING_[123]$/.test(paragraph.style)) { section.subheading = itemTitle(text); group = undefined; continue; }
    if (isSectionHeading(paragraph)) { section = { title: cleanTitle(text), paragraphs: [], groups: [] }; sections.push(section); group = undefined; continue; }
    if (!section) continue;
    if (paragraph.style === 'HEADING_2') { section.subheading = text; group = undefined; continue; }
    if (paragraph.style === 'HEADING_3') { group = { title: itemTitle(text), paragraphs: [], bullets: [] }; section.groups.push(group); continue; }
    if (text.startsWith('CTA:')) { section.paragraphs.push(text); continue; }
    if (group) (paragraph.list ? group.bullets : group.paragraphs).push(text);
    else if (paragraph.list && /Industries/i.test(section.title) && slug === 'product-development-services') section.groups.push({ title: text, paragraphs: [], bullets: [] });
    else section.paragraphs.push(text);
  }
  return { heroTitle, heroDescription, heroCta, sections };
}

function Glyph({ index }: { index: number }) { const icons = [<g key="a"><path d="M6.5 18h10.8a3.7 3.7 0 0 0 .4-7.4A6 6 0 0 0 6.2 9a4.5 4.5 0 0 0 .3 9Z"/><path d="M9 14h6M12 11v6"/></g>,<g key="b"><path d="m4 8 8-4 8 4-8 4-8-4Z"/><path d="m4 12 8 4 8-4M4 16l8 4 8-4"/></g>,<g key="c"><path d="M12 3 5 6v5c0 4.8 3 8 7 10 4-2 7-5.2 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></g>,<g key="d"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="12" cy="18" r="2"/><path d="m8 7 8 0M7.5 8l3.5 8M16.5 9 13 16"/></g>,<g key="e"><path d="M5 20V10M12 20V4M19 20v-7"/><path d="M3 20h18"/></g>,<g key="f"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/></g>]; return <svg viewBox="0 0 24 24" aria-hidden="true">{icons[index % icons.length]}</svg>; }
function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) { const reduce = useReducedMotion(); return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .14 }} transition={{ duration: .52, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>; }
function Heading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) { return <div className={`${styles.heading} ${center ? styles.center : ''}`}><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>; }
function cardDescription(group: ContentGroup) {
  const paragraph = group.paragraphs.find((text) => text.trim().length > 0);
  if (paragraph) return paragraph;
  if (group.bullets.length === 0) return '';
  if (group.bullets.length === 1) return `${group.bullets[0].replace(/[.]+$/, '')}.`;
  if (group.bullets.length === 2) return `${group.bullets[0]} and ${group.bullets[1].replace(/[.]+$/, '')}.`;
  return `${group.bullets.slice(0, -1).join(', ')}, and ${group.bullets[group.bullets.length - 1].replace(/[.]+$/, '')}.`;
}

function GroupsGrid({ groups }: { groups: ContentGroup[] }) {
  return (
    <div className={styles.featureGrid}>
      {groups.map((group, index) => {
        const description = cardDescription(group);
        return (
          <Reveal key={group.title} delay={(index % 3) * .06}>
            <article className={styles.featureCard}>
              <div className={styles.icon}><Glyph index={index} /></div>
              <h3>{group.title}</h3>
              {description ? <p>{description}</p> : null}
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

function isTechStackSection(title: string) {
  if (/Advanced|Emerging/i.test(title)) return false;
  return /Tech Stack|Tools We Use|Technologies\s*&\s*Tech|Technologies\b/i.test(title);
}

const FOOD_DELIVERY_STACK_KEYS = [
  'flutter', 'react', 'react native', 'swift', 'kotlin', 'mysql', 'postgresql', 'mongodb',
  'aws', 'amazon web services', 'amazon web services (aws)', 'google cloud', 'google cloud platform',
  'google cloud platform (gcp)', 'azure', 'microsoft azure',
  'docker', 'python', 'java', 'node.js', 'next.js', '.net',
] as const;

const TECH_LOGO_KEYS = new Set<string>([...FOOD_DELIVERY_STACK_KEYS, ...technologyWebpLogoKeys]);

function parseTechNames(group: ContentGroup) {
  const chunks = [
    ...group.bullets,
    ...group.paragraphs.flatMap((text) => text.split(/,\s*|\band\b/i)),
  ];

  return chunks
    .map((item) => item.replace(/^[•\-\s]+/, '').replace(/[.?!]+$/g, '').trim())
    .filter((item) => Boolean(item) && item.length <= 42 && !/[!?]/.test(item) && !/\.\s/.test(item) && item.split(/\s+/).length <= 6)
    .filter((item) => TECH_LOGO_KEYS.has(item.toLowerCase()));
}

function toTechStackGroups(groups: ContentGroup[]): IndustryStackGroup[] {
  return groups
    .map((group) => ({
      label: group.title,
      items: parseTechNames(group).map((name) => ({ name })),
    }))
    .filter((group) => group.items.length > 0);
}

export function DocumentServicePage({ page }: { page: DocumentServicePageData }) {
  const parsed = parseDocument(page.paragraphs, page.slug);
  const faqSection = parsed.sections.find((section) => /FAQ/i.test(section.title));
  const faqs = faqSection?.groups.map((group) => ({ q: group.title, a: [...group.paragraphs, ...group.bullets].join(' ') })) ?? [];
  const finalCta = parsed.sections.find((section) => /Final CTA/i.test(section.title));
  const ctaCopy = finalCta?.paragraphs.filter((text) => !text.startsWith('CTA:')) ?? [];
  const ctaDescription = ctaCopy[0] ?? '';
  const ctaLabel = finalCta?.paragraphs.find((text) => text.startsWith('CTA:'))?.replace(/^CTA:\s*/, '') ?? 'Start a conversation';

  return <main className={styles.page}>
    <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: parsed.heroTitle, path: `/${page.slug}` }])}/><JsonLd data={serviceJsonLd(parsed.heroTitle, parsed.heroDescription, `${SITE_URL}/${page.slug}`)}/><JsonLd data={faqJsonLd(faqs)}/>
    <AiServiceReferenceHero title={parsed.heroTitle} description={parsed.heroDescription} cta={parsed.heroCta} headingId={`${page.slug}-hero-title`} backgroundImage={page.heroImage} backgroundPosition={page.heroImagePosition}/>
    <ClientLogosMarquee />
    {parsed.sections.map((section, sectionIndex) => {
      if (/FAQ|Final CTA/i.test(section.title)) return null;
      if (/Industries/i.test(section.title)) {
        return (
          <LazyMount key={section.title} rootMargin="280px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
            <AiDevelopmentServicesSection
              title={section.title}
              description={section.paragraphs.join(' ')}
              items={section.groups.map((group) => ({
                title: group.title,
                image: imageForIndustry(group.title, page.slug),
                description: [...group.paragraphs, ...group.bullets].join(' '),
              }))}
              headingId={`${page.slug}-industries-title`}
              ariaLabel={`${page.slug} industries`}
              columns={4}
              showNumbers={false}
            />
          </LazyMount>
        );
      }
      if (sectionIndex === 0) {
        return (
          <LazyMount key={section.title} rootMargin="120px 0px" fallback={<SectionSkeleton />} minHeight={520}>
            <>
              <section className={styles.section}>
                <div className={`${styles.container} ${styles.overview}`}>
                  <Reveal className={styles.overviewCopy}>
                    <span className={styles.eyebrow}>Built for business growth</span>
                    <h2>{section.title}</h2>
                    {section.paragraphs.slice(0, 2).map((text) => <p key={text}>{text}</p>)}
                  </Reveal>
                  <Reveal className={styles.overviewMedia} delay={.08}>
                    <figure>
                      <Image
                        src={page.overviewImage ?? page.heroImage}
                        alt={page.overviewImageAlt}
                        width={1792}
                        height={1024}
                        sizes="(max-width: 900px) 92vw, 50vw"
                        unoptimized
                        loading="lazy"
                      />
                    </figure>
                  </Reveal>
                </div>
              </section>
              {section.groups.length > 0 && (
                <section className={`${styles.section} ${styles.soft}`}>
                  <div className={styles.container}>
                    <GroupsGrid groups={section.groups} />
                  </div>
                </section>
              )}
            </>
          </LazyMount>
        );
      }
      if (isTechStackSection(section.title)) {
        const stackGroups = toTechStackGroups(section.groups);
        return (
          <LazyMount key={section.title} rootMargin="100px 0px" fallback={<SectionSkeleton variant="tech" />} minHeight={520}>
            <section className={styles.section}>
              <div className={styles.container}>
                <Heading
                  eyebrow="Technology ecosystem"
                  title={section.title}
                  text={section.paragraphs[0] || 'We select technologies by category based on product requirements, platforms, performance, security, and long-term maintainability.'}
                />
                {stackGroups.length > 0 ? <IndustryTechStack groups={stackGroups} /> : null}
                {section.paragraphs.length > 1 && <p className={styles.techNote}>{section.paragraphs[section.paragraphs.length - 1]}</p>}
              </div>
            </section>
          </LazyMount>
        );
      }
      if (/Process/i.test(section.title)) {
        return (
          <LazyMount key={section.title} rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={520}>
            <section className={styles.section}>
              <div className={styles.container}>
                <Heading eyebrow="A clear path to production" title={section.title} text={section.paragraphs.join(' ')} />
                <div className={styles.processGrid}>
                  {section.groups.map((group, index) => (
                    <Reveal key={group.title} delay={(index % 4) * .05}>
                      <article className={styles.processCard}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <div className={styles.icon}><Glyph index={index} /></div>
                        <h3>{group.title}</h3>
                        {group.paragraphs.slice(0, 1).map((text) => <p key={text}>{text}</p>)}
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          </LazyMount>
        );
      }
      const dark = /Security|Compliance|Quality/i.test(section.title) && !/Why/i.test(section.title);
      const wash = /Why Choose|Advanced|Emerging/i.test(section.title);
      return (
        <LazyMount key={section.title} rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
          <section className={`${styles.section} ${dark ? styles.darkSection : wash ? styles.blueWash : ''}`}>
            <div className={styles.container}>
              <Heading eyebrow={dark ? 'Secure by design' : wash ? 'Built for what’s next' : 'Our capabilities'} title={section.title} text={section.paragraphs.join(' ')} />
              <GroupsGrid groups={section.groups} />
            </div>
          </section>
        </LazyMount>
      );
    })}
    {faqSection && (
      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={480}>
        <section className={styles.faq} aria-labelledby={`${page.slug}-faq-title`}>
          <div className={styles.container}>
            <div className={styles.faqGrid}>
              <div className={styles.faqHead}>
                <h2 id={`${page.slug}-faq-title`}>What to know before starting</h2>
              </div>
              <div className={styles.faqList}>
                {faqs.map((faq) => (
                  <details key={faq.q} name={`${page.slug}-faq`}>
                    <summary>
                      <h3>{faq.q}</h3>
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </LazyMount>
    )}
    {finalCta && (
      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <CaseStudyIndustryCta
          id={`${page.slug}-cta`}
          titleId={`${page.slug}-cta-title`}
          eyebrow="Ready for what's next?"
          title={finalCta.subheading ?? finalCta.title}
          description={ctaDescription || 'Share your objectives, current challenges, and available assets. Our team can discuss a scoped approach, delivery priorities, and suitable next steps.'}
          buttonLabel={ctaLabel}
          image={servicesCategoryCtaImage}
          imageAlt={servicesCategoryCtaImageAlt}
        />
      </LazyMount>
    )}
  </main>;
}
