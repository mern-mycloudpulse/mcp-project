export type DigitalItem = {
  title: string;
  text?: string;
  paragraphs?: string[];
  href?: string;
  points?: string[];
};

export type DigitalTextPart = {
  text: string;
  strong?: boolean;
  href?: string;
};

export type DigitalGroup = {
  eyebrow?: string;
  title: string;
  lead?: string;
  paragraphs?: string[];
  richParagraphs?: DigitalTextPart[][];
  image?: string;
  imageAlt?: string;
  variant: 'cards' | 'process' | 'journey' | 'chips' | 'list' | 'why' | 'why-analytics';
  columns?: 2 | 3 | 4;
  tone?: 'default' | 'soft';
  items: DigitalItem[];
};

export type DigitalGrowthContent = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  showClientLogos?: boolean;
  showRelated?: boolean;
  showSupplemental?: boolean;
  showTestimonials?: boolean;
  compactSpacing?: boolean;
  testimonialHeading?: string;
  faqIntro?: {
    eyebrow?: string;
    title: string;
    description?: string;
    showCta?: boolean;
  };
  hero: {
    eyebrow?: string;
    title: string;
    description: string;
    descriptionParagraphs?: string[];
    cta: string;
    videoSrc?: string;
    posterImage?: string;
    backgroundImage: string;
    backgroundPosition?: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    points?: string[];
    image: string;
    imageAlt: string;
  };
  groups: DigitalGroup[];
  faqs: { q: string; a: string }[];
  closing: {
    eyebrow?: string;
    title: string;
    paragraphs: string[];
    cta: string;
    image: string;
    imageAlt: string;
  };
};
