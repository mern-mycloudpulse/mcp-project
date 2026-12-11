import { digitalCategoryClosingImage } from './assets';
import {
  digitalClosing,
  heroDescriptionParagraphs,
  shortBusinessNeeds,
  shortDeliverables,
  shortOutcomes,
  shortProcessItems,
  whyChooseParagraphs,
  whyItMattersParagraphs,
} from './sharedUiCopy';
import type { DigitalGrowthContent } from './types';

const heroLead =
  'A healthier website architecture that helps search engines discover important pages and helps users reach them quickly.';

export const technicalSeoPage: DigitalGrowthContent = {
  path: '/digital/technical-seo',
  seoTitle: 'Technical SEO Services | MyCloudPulse Technology',
  seoDescription:
    'Explore technical SEO services from MyCloudPulse. Discover practical audits, clear roadmaps, implementation support, and performance reporting tailored to your goals.',
  showClientLogos: true,
  showRelated: false,
  showSupplemental: false,
  showTestimonials: true,
  compactSpacing: true,
  testimonialHeading: 'Client testimonials',
  faqIntro: {
    eyebrow: 'FAQs',
    title: 'Frequently Asked Questions',
    description: '',
    showCta: false,
  },
  hero: {
    title: 'Technical SEO Services',
    description: heroLead,
    descriptionParagraphs: heroDescriptionParagraphs('Technical SEO Services', heroLead),
    cta: 'Discuss your project with MyCloudPulse',
    backgroundImage: '/images/digital/technical-seo/hero.webp',
    backgroundPosition: 'center',
  },
  intro: {
    eyebrow: 'Why It Matters',
    title: 'Why Technical SEO Services Matters',
    paragraphs: whyItMattersParagraphs(
      'Technical SEO Services',
      'Customers discover businesses through questions, comparisons, and moments of need. Technical SEO connects those moments to pages that load cleanly, stay crawlable, and guide the next step.',
    ),
    image: '/images/digital/technical-seo/intro.webp',
    imageAlt: 'Technical SEO architecture, performance, and indexation planning',
  },
  groups: [
    {
      eyebrow: 'Services',
      title: 'Our Technical SEO Services',
      variant: 'cards',
      columns: 2,
      items: [
        {
          title: 'Crawling and indexation',
          paragraphs: [
            'Technical audits distinguish URLs that exist from pages that deserve indexing—crawl paths, canonicals, robots directives, sitemaps, and server responses.',
            'The aim is not to index every URL, but to make the right pages discoverable and remove conflicting instructions.',
          ],
        },
        {
          title: 'Site architecture and internal links',
          paragraphs: [
            'Logical categories and descriptive links make a website easier to navigate for people and search engines.',
            'We inspect click depth, orphan pages, faceted navigation, and duplicate paths so high-value pages stay connected without confusing loops.',
          ],
        },
        {
          title: 'Performance and Core Web Vitals',
          paragraphs: [
            'Slow experiences can frustrate visitors even when rankings remain stable. We review page weight, images, fonts, caching, and template behavior.',
            'Performance work is prioritized by real user impact—especially on mobile—rather than a single laboratory score.',
          ],
        },
        {
          title: 'Rendering and JavaScript',
          paragraphs: [
            'Modern frameworks can deliver excellent experiences, but important content and links must remain accessible.',
            'We compare rendered output with source HTML and test navigation under realistic conditions before recommending rendering approaches.',
          ],
        },
        {
          title: 'Structured data and international signals',
          paragraphs: [
            'Schema markup should accurately describe visible content; it does not guarantee a rich result.',
            'For multilingual sites, we review hreflang, canonicalization, and language consistency so each signal supports a clear information architecture.',
          ],
        },
        {
          title: 'Migration and release safeguards',
          paragraphs: [
            'Redesigns and domain moves introduce risk through changed URLs, lost metadata, redirect gaps, and blocked environments.',
            'We create redirect maps, benchmark key pages, test staging, and monitor post-launch indexation to protect organic equity.',
          ],
        },
      ],
    },
    {
      eyebrow: 'Process',
      title: 'Our Technical SEO Services Process',
      variant: 'process',
      tone: 'soft',
      items: shortProcessItems,
    },
    {
      eyebrow: 'Outcomes',
      title: 'What Technical SEO Services Can Help You Achieve',
      variant: 'cards',
      columns: 3,
      items: shortOutcomes,
    },
    {
      eyebrow: 'Business Needs',
      title: 'Technical SEO Services for Different Business Needs',
      variant: 'cards',
      columns: 2,
      tone: 'soft',
      items: shortBusinessNeeds,
    },
    {
      eyebrow: 'Deliverables',
      title: 'What Your Engagement Can Include',
      paragraphs: [
        'Depending on access and scope, analysis may use Search Console, analytics, crawl data, page-speed checks, and shared dashboards. Tools inform judgment; they do not replace it.',
        'We document assumptions, before-and-after examples where useful, and whether each change is technical, editorial, analytical, or strategic so the plan stays maintainable.',
      ],
      variant: 'cards',
      columns: 2,
      tone: 'soft',
      items: shortDeliverables,
    },
    {
      eyebrow: 'Why MyCloudPulse',
      title: 'Why Choose MyCloudPulse',
      paragraphs: whyChooseParagraphs('technical SEO services'),
      image: '/images/digital/technical-seo/intro.webp',
      imageAlt: 'Technical SEO analytics dashboard showing measurable search growth',
      variant: 'why-analytics',
      items: [],
    },
  ],
  faqs: [
    {
      q: 'How long does it take to see results?',
      a: 'There is no universal timeline. Some technical corrections are visible in reporting relatively quickly, while competitive content and authority initiatives may take months. The starting condition of the site, implementation speed, competition, and search demand all matter.',
    },
    {
      q: 'Can you guarantee first-page rankings?',
      a: 'No responsible provider can guarantee a specific position. Search engines determine rankings and regularly change their systems. We commit to a transparent process, agreed deliverables, and measurement of meaningful business outcomes.',
    },
    {
      q: 'Will you need access to our website?',
      a: 'Usually some level of access or collaboration is needed for implementation and measurement. We agree permissions in advance and prefer least-privilege access. Your team can implement recommendations if direct access is not appropriate.',
    },
    {
      q: 'Do we need new content every month?',
      a: 'Not necessarily. The correct cadence depends on the gaps in existing coverage and the capacity to maintain quality. Updating important pages may deliver more value than publishing large volumes of low-value articles.',
    },
    {
      q: 'How do you measure success?',
      a: 'We select metrics aligned with business goals: relevant visibility, engaged organic traffic, qualified enquiries, purchases, or assisted conversions. Reports also track work completed and limitations in attribution.',
    },
    {
      q: 'Can this work alongside paid advertising?',
      a: 'Yes. Organic and paid campaigns can share search-intent insights and landing-page learning while serving different time horizons. Coordination helps avoid contradictory messaging and improves how performance is interpreted.',
    },
    {
      q: 'What if our site is being redesigned?',
      a: 'We recommend involving the optimization team before launch. URL mapping, metadata preservation, redirect testing, internal links, and post-launch checks can reduce the risk of losing useful organic visibility.',
    },
    {
      q: 'Do you work with international businesses?',
      a: 'A strategy can be designed for local, national, or international audiences. International projects require careful consideration of language, regional intent, legal claims, location targeting, and localized content.',
    },
  ],
  closing: digitalClosing(
    'MyCloudPulse team discussing a technical SEO growth plan',
    digitalCategoryClosingImage,
  ),
};
