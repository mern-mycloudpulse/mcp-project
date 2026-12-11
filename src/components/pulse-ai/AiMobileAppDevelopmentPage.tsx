import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { aiMobileAppDevelopmentPage as content } from '@/data/pulse-ai/aiMobileAppDevelopmentPage';
import type { AiLifecyclePageData, AiServiceSection } from '@/data/pulse-ai/aiLifecycleServicePages';

const pageContent: AiLifecyclePageData = {
  slug: 'ai-mobile-app-development-services',
  hero: {
    title: content.hero.title,
    description: content.hero.paragraphs.join(' '),
    cta: content.hero.cta,
    image: '/images/pulseAi/ai-mobile-app-development-services/hero_section.webp',
  },
  sections: [
    {
      eyebrow: 'From data to daily value',
      title: content.need.title,
      paragraphs: content.need.paragraphs,
      visual: {
        src: '/images/pulseAi/ai-development/ai-operations-hero.webp',
        alt: 'AI-powered mobile product operations workspace showing connected knowledge, workflows and intelligent insights',
        width: 1600,
        height: 900,
      },
      variant: 'split',
    },
    {
      eyebrow: 'End-to-end AI product delivery',
      title: content.services.title,
      description: content.services.description,
      items: content.services.items,
      iconCards: true,
      variant: 'cards',
    },
    {
      eyebrow: 'Applied AI experience',
      title: content.experience.title,
      description: content.experience.description,
      items: content.experience.items.map((item) => ({
        title: item.title,
        description: item.lead,
        points: item.points,
      })),
      iconCards: true,
      variant: 'cards',
    },
    {
      eyebrow: 'Concept to continuous support',
      title: content.process.title,
      description: 'A structured development journey that moves your AI-powered mobile application from discovery through production and ongoing support.',
      items: content.process.items,
      variant: 'agent-process',
    },
    {
      eyebrow: 'A fit-for-purpose stack',
      title: content.technologies.title,
      description: content.technologies.description,
      items: content.technologies.items,
      variant: 'agent-toolkit',
    },
    {
      eyebrow: 'Work your way',
      title: content.engagement.title,
      items: content.engagement.items,
      iconCards: true,
      variant: 'cards',
    },
    {
      eyebrow: 'A reliable AI product partner',
      title: content.why.title,
      items: content.why.items,
      variant: 'why',
    },
    {
      eyebrow: 'Explore the opportunity',
      title: content.insights.title,
      items: content.insights.items,
      iconCards: true,
      variant: 'cards',
    },
  ] satisfies readonly AiServiceSection[],
  industries: content.industries,
  conclusion: {
    title: content.cta.title,
    paragraphs: [content.cta.description],
    cta: content.cta.label,
  },
};

export function AiMobileAppDevelopmentPage() {
  return <AiLifecycleServicePage content={pageContent} />;
}
