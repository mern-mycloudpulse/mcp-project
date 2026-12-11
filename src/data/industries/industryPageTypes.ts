export type IndustryCard = {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
};

export type IndustryPanel = {
  id: string;
  label: string;
  intro: string;
  points: string[];
  image?: string;
  imageAlt?: string;
};

export type IndustryStackGroup = {
  label: string;
  items: Array<{ name: string; logo?: string }>;
};

export type IndustryPageData = {
  heroHighlights?: string[];
  heroFormHint?: string;
  servicesCta?: { eyebrow: string; title: string; description: string; buttonLabel: string; image?: string; imageAlt?: string };
  slug: string;
  menuLabel: string;
  seoTitle: string;
  seoDescription: string;
  hero: { title: string; description: string; cta: string; image: string; imageAlt: string };
  intro: { title: string; description: string; image?: string; imageAlt?: string };
  services: { title: string; description: string; items: IndustryCard[] };
  solutions: { title: string; description: string; items: IndustryCard[] };
  customer: { title: string; description: string; items: IndustryCard[]; image?: string; imageAlt?: string; cta?: string };
  stakeholders: { title: string; description: string; panels: IndustryPanel[] };
  features: { title: string; description: string; items: IndustryCard[] };
  integrations: { title: string; paragraphs: string[]; items: string[]; closing: string };
  ai: { title: string; paragraphs: string[]; items: string[]; closing: string };
  security: { title: string; paragraphs: string[]; cta?: string; image?: string; imageAlt?: string };
  stack: { title: string; description: string; groups: IndustryStackGroup[] };
  process: { title: string; description?: string; items: IndustryCard[] };
  audiences: { title: string; description: string; items: string[]; closing?: string; cta?: string };
  why: { title: string; description?: string; items: IndustryCard[] };
  close: { eyebrow?: string; title: string; paragraphs: string[]; primaryCta: string; secondaryCta: string; image?: string; imageAlt?: string };
  faqs: Array<{ q: string; a: string }>;
};
