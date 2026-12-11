import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { aiAgentDevelopmentPage as content } from '@/data/pulse-ai/aiAgentDevelopmentPage';
import type { AiLifecyclePageData } from '@/data/pulse-ai/aiLifecycleServicePages';

const pageContent: AiLifecyclePageData = {
  slug: 'ai-agent-development',
  hero: {
    ...content.hero,
    image: '/images/pulseAi/ai-agent-development/hero-img.webp',
  },
  sections: [
    {
      eyebrow: 'Intelligence that acts',
      title: content.overview.title,
      paragraphs: content.overview.paragraphs,
      visual: {
        src: '/images/pulseAi/ai-agent-development/agent-orchestration-hero.webp',
        alt: 'AI agent orchestration dashboard showing planning, research, data and action agents connected to business tools',
        width: 1600,
        height: 900,
      },
      variant: 'split',
    },
    {
      eyebrow: 'Purpose-built intelligence',
      title: content.agentTypes.title,
      description: content.agentTypes.description,
      items: content.agentTypes.items,
      iconCards: true,
      variant: 'cards',
    },
    {
      eyebrow: 'A clear path to production',
      title: content.process.title,
      description: content.process.description,
      items: content.process.items,
      variant: 'agent-process',
    },
    {
      eyebrow: content.technology.eyebrow,
      title: content.technology.title,
      description: content.technology.description,
      items: content.technology.items.map((title) => ({ title })),
      variant: 'agent-toolkit',
    },
    {
      eyebrow: 'Built for long-term value',
      title: content.why.title,
      items: content.why.items,
      variant: 'why',
    },
  ],
  industries: {
    title: content.industries.title,
    description: content.industries.description,
    items: content.industries.items.map(({ name, number, icon }) => ({ name, number, icon })),
  },
  conclusion: {
    title: 'Build an AI Agent That Moves Your Business Forward',
    paragraphs: [
      'Work with our AI specialists to turn complex workflows into secure, scalable and intelligent agent experiences.',
    ],
    cta: 'Book a Consultation',
  },
};

export function AiAgentDevelopmentPage() {
  return <AiLifecycleServicePage content={pageContent} />;
}
