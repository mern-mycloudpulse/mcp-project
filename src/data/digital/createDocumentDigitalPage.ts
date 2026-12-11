import { digitalPageAssets } from './assets';
import {
  digitalClosing,
  heroDescriptionParagraphs,
  shortCapabilityParagraphs,
  shortProcessItems,
  whyChooseParagraphs,
  whyItMattersParagraphs,
} from './sharedUiCopy';
import type { DigitalGrowthContent, DigitalItem } from './types';

type CapabilityMode = 0 | 1 | 2 | 3 | 4;

type DocumentDigitalPageOptions = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  serviceName: string;
  serviceNameLower: string;
  heroDescription: string;
  imageAlt: string;
  capabilities: { title: string; mode: CapabilityMode }[];
  deliverables: string[];
  scenarios: string[];
  faqs: { q: string; a: string }[];
};

function scenarioItem(title: string): DigitalItem {
  return {
    title,
    text: `For a team managing a ${title.toLowerCase()}, we map audience questions to the right assets, review friction, and define a practical improvement backlog that can be maintained.`,
  };
}

export function createDocumentDigitalPage(options: DocumentDigitalPageOptions): DigitalGrowthContent {
  const assets = digitalPageAssets(options.path);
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
    faqIntro: {
      eyebrow: 'FAQs',
      title: 'Frequently Asked Questions',
      description: '',
      showCta: false,
    },
    hero: {
      title: options.serviceName,
      description: options.heroDescription,
      descriptionParagraphs: heroDescriptionParagraphs(options.serviceName, options.heroDescription),
      cta: 'Discuss your project with MyCloudPulse',
      backgroundImage: assets.hero,
      backgroundPosition: 'center',
    },
    intro: {
      eyebrow: 'Why It Matters',
      title: `Why ${options.serviceName} Matters`,
      paragraphs: whyItMattersParagraphs(options.serviceName, options.heroDescription),
      image: assets.intro,
      imageAlt: options.imageAlt,
    },
    groups: [
      {
        eyebrow: 'Services',
        title: `Our ${options.serviceName}`,
        lead: `${options.serviceName} connects commercial priorities with practical research, implementation and measurement.`,
        variant: 'cards',
        columns: 2,
        items: options.capabilities.map((item) => ({
          title: item.title,
          paragraphs: shortCapabilityParagraphs(item.title),
        })),
      },
      {
        eyebrow: 'Process',
        title: `Our ${options.serviceName} Process`,
        variant: 'process',
        tone: 'soft',
        items: shortProcessItems,
      },
      {
        eyebrow: 'Deliverables',
        title: 'What Our Team Can Deliver',
        lead: 'The final deliverables are agreed during discovery. Each item links to a business objective and is reviewed with the responsible stakeholder before release.',
        variant: 'list',
        items: options.deliverables.map((title) => ({ title })),
      },
      {
        eyebrow: 'Business Needs',
        title: `${options.serviceName} for Different Business Needs`,
        variant: 'cards',
        columns: 3,
        items: options.scenarios.map(scenarioItem),
      },
      {
        eyebrow: 'Why MyCloudPulse',
        title: 'Why Choose MyCloudPulse',
        paragraphs: whyChooseParagraphs(options.serviceNameLower),
        image: assets.intro,
        imageAlt: `${options.serviceName} planning with MyCloudPulse`,
        variant: 'why-analytics',
        items: [],
      },
    ],
    faqs: options.faqs,
    closing: digitalClosing(`MyCloudPulse team planning ${options.serviceNameLower}`, assets.closing),
  };
}
