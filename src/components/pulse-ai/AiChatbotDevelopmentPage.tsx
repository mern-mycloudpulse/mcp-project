import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { aiChatbotDevelopmentPage as content } from '@/data/pulse-ai/aiChatbotDevelopmentPage';
import type { AiLifecyclePageData } from '@/data/pulse-ai/aiLifecycleServicePages';

const pageContent: AiLifecyclePageData = {
  slug: 'ai-chatbot-development-services',
  hero: {
    title: content.hero.title,
    description: content.hero.description,
    cta: content.hero.cta,
    image: '/images/pulseAi/ai-chatbot-development-services/banner.webp',
  },
  sections: [
    {
      eyebrow: 'Designed for useful conversations',
      title: content.features.title,
      paragraphs: [
        'We create chatbot systems that boost efficiency for both employees and customers, with conversations that feel natural across the channels people already use.',
        'From lead qualification and faster responses to secure enterprise-grade data handling, our chatbots reduce repetitive support work while helping teams stay focused on higher-value conversations.',
      ],
      visual: {
        src: '/images/pulseAi/ai-chatbot-development-services/chatbot-operations-hero.webp',
        alt: 'Enterprise AI chatbot operations interface showing conversational automation, analytics and connected support channels',
        width: 1600,
        height: 900,
      },
      variant: 'split',
    },
    {
      eyebrow: 'End-to-end chatbot engineering',
      title: content.services.title,
      description: content.services.description,
      items: content.services.items,
      iconCards: true,
      variant: 'cards',
    },
    {
      eyebrow: 'From intent to continuous improvement',
      title: content.process.title,
      description: content.process.description,
      items: content.process.items,
      variant: 'agent-process',
    },
    {
      eyebrow: 'Platforms and channels',
      title: content.stacks.title,
      description: content.stacks.description,
      items: content.stacks.items,
      variant: 'agent-toolkit',
    },
    {
      eyebrow: 'A practical AI delivery partner',
      title: content.why.title,
      items: content.why.items,
      variant: 'why',
    },
  ],
  industries: content.industries,
  faqs: content.faqs,
  conclusion: {
    title: content.projectCta.title,
    paragraphs: [content.projectCta.description],
    cta: content.projectCta.cta,
  },
};

export function AiChatbotDevelopmentPage() {
  return <AiLifecycleServicePage content={pageContent} />;
}
