import { digitalPageAssets } from './assets';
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
import type { DigitalGrowthContent, DigitalItem } from './types';

type LegacySeoPageOptions = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  serviceName: string;
  serviceNameLower: string;
  heroDescription: string;
  services: DigitalItem[];
  imageAlt: string;
  heroImage?: string;
  introImage?: string;
};

function shortenServiceItem(item: DigitalItem): DigitalItem {
  if (item.paragraphs?.length) {
    return {
      ...item,
      paragraphs: item.paragraphs.slice(0, 2).map((paragraph, index) => {
        if (paragraph.length <= 220) return paragraph;
        const trimmed = paragraph.slice(0, 200).replace(/\s+\S*$/, '');
        return index === 0 ? `${trimmed}.` : `${trimmed}.`;
      }),
      text: undefined,
    };
  }
  if (item.text && item.text.length > 220) {
    const trimmed = item.text.slice(0, 200).replace(/\s+\S*$/, '');
    return { ...item, text: `${trimmed}.` };
  }
  return item;
}

export function createLegacySeoPage(options: LegacySeoPageOptions): DigitalGrowthContent {
  const { serviceName, serviceNameLower } = options;
  const assets = digitalPageAssets(options.path);
  const heroImage = options.heroImage ?? assets.hero;
  const introImage = options.introImage ?? assets.intro;
  const heroLead = options.heroDescription;
  return {
    path: options.path,
    seoTitle: options.seoTitle,
    seoDescription: options.seoDescription,
    showClientLogos: true,
    showRelated: false,
    showSupplemental: false,
    showTestimonials: true,
    compactSpacing: true,
    testimonialHeading: 'Client testimonials',
    faqIntro: { eyebrow: 'FAQs', title: 'Frequently Asked Questions', description: '', showCta: false },
    hero: {
      title: serviceName,
      description: heroLead,
      descriptionParagraphs: heroDescriptionParagraphs(serviceName, heroLead),
      cta: 'Discuss your project with MyCloudPulse',
      backgroundImage: heroImage,
      backgroundPosition: 'center',
    },
    intro: {
      eyebrow: 'Why It Matters',
      title: `Why ${serviceName} Matters`,
      paragraphs: whyItMattersParagraphs(serviceName, heroLead),
      image: introImage,
      imageAlt: options.imageAlt,
    },
    groups: [
      { eyebrow: 'Services', title: `Our ${serviceName}`, variant: 'cards', columns: 2, items: options.services.map(shortenServiceItem) },
      { eyebrow: 'Process', title: `Our ${serviceName} Process`, variant: 'process', tone: 'soft', items: shortProcessItems },
      { eyebrow: 'Outcomes', title: `What ${serviceName} Can Help You Achieve`, variant: 'cards', columns: 3, items: shortOutcomes },
      { eyebrow: 'Business Needs', title: `${serviceName} for Different Business Needs`, variant: 'cards', columns: 2, tone: 'soft', items: shortBusinessNeeds },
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
        paragraphs: whyChooseParagraphs(serviceNameLower),
        image: introImage,
        imageAlt: `${serviceName} analytics dashboard showing measurable search growth`,
        variant: 'why-analytics',
        items: [],
      },
    ],
    faqs: [
      { q: 'How long does it take to see results?', a: 'There is no universal timeline. Some technical corrections are visible in reporting relatively quickly, while competitive content and authority initiatives may take months. The starting condition of the site, implementation speed, competition, and search demand all matter.' },
      { q: 'Can you guarantee first-page rankings?', a: 'No responsible provider can guarantee a specific position. Search engines determine rankings and regularly change their systems. We commit to a transparent process, agreed deliverables, and measurement of meaningful business outcomes.' },
      { q: 'Will you need access to our website?', a: 'Usually some level of access or collaboration is needed for implementation and measurement. We agree permissions in advance and prefer least-privilege access. Your team can implement recommendations if direct access is not appropriate.' },
      { q: 'Do we need new content every month?', a: 'Not necessarily. The correct cadence depends on the gaps in existing coverage and the capacity to maintain quality. Updating important pages may deliver more value than publishing large volumes of low-value articles.' },
      { q: 'How do you measure success?', a: 'We select metrics aligned with business goals: relevant visibility, engaged organic traffic, qualified enquiries, purchases, or assisted conversions. Reports also track work completed and limitations in attribution.' },
      { q: 'Can this work alongside paid advertising?', a: 'Yes. Organic and paid campaigns can share search-intent insights and landing-page learning while serving different time horizons. Coordination helps avoid contradictory messaging and improves how performance is interpreted.' },
      { q: 'What if our site is being redesigned?', a: 'We recommend involving the optimization team before launch. URL mapping, metadata preservation, redirect testing, internal links, and post-launch checks can reduce the risk of losing useful organic visibility.' },
      { q: 'Do you work with international businesses?', a: 'A strategy can be designed for local, national, or international audiences. International projects require careful consideration of language, regional intent, legal claims, location targeting, and localized content.' },
    ],
    closing: digitalClosing(`MyCloudPulse team discussing a ${serviceNameLower} growth plan`, assets.closing),
  };
}
