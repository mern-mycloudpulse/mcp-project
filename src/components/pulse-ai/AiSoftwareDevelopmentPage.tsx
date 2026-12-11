import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { aiSoftwareDevelopmentPage as content } from '@/data/pulse-ai/aiSpecialistServicePages';
import type { AiLifecyclePageData, AiServiceSection } from '@/data/pulse-ai/aiLifecycleServicePages';

const [delivery, services, technologies, process, engineers, whyChoose] = content.sections;

const pageContent: AiLifecyclePageData = {
  ...content,
  sections: [
    {
      ...delivery,
      description: undefined,
      items: undefined,
      paragraphs: [
        'As an experienced AI software development company, we create solutions designed specifically around your business. From the first consultation to full-scale deployment, we make sure the AI you invest in truly supports your operations.',
        'Our team helps you move from discovery and model selection through integration, training, deployment, and ongoing optimization so your AI software stays useful as your business grows.',
      ],
      visual: {
        src: '/images/pulseAi/ai-development/ai-delivery-workspace.webp',
        alt: 'Production AI delivery workspace showing data preparation, model validation, deployment and monitoring',
        width: 1600,
        height: 900,
      },
      variant: 'split',
    },
    { ...services, iconCards: true, variant: 'cards' },
    { ...technologies, variant: 'agent-toolkit' },
    { ...process, variant: 'agent-process' },
    { ...engineers, iconCards: true, variant: 'cards' },
    { ...whyChoose, variant: 'why' },
  ] satisfies readonly AiServiceSection[],
};

export function AiSoftwareDevelopmentPage() {
  return <AiLifecycleServicePage content={pageContent} />;
}
