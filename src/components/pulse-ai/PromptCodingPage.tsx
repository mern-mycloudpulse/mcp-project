import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { promptCodingPage as content } from '@/data/pulse-ai/aiSpecialistServicePages';
import type { AiLifecyclePageData, AiServiceSection } from '@/data/pulse-ai/aiLifecycleServicePages';

const [overview, benefits, capabilities, useCases, process, technologies, whyChoose] = content.sections;

const pageContent: AiLifecyclePageData = {
  ...content,
  sections: [
    {
      ...overview,
      visual: {
        src: '/images/pulseAi/ai-development/ai-delivery-workspace.webp',
        alt: 'AI workspace for designing, testing, validating and deploying production prompt workflows',
        width: 1600,
        height: 900,
      },
      variant: 'split',
    },
    { ...benefits, iconCards: true, variant: 'cards' },
    { ...capabilities, iconCards: true, variant: 'cards' },
    {
      ...useCases,
      items: useCases.items?.map((item) => ({
        title: item.title,
        description: item.points?.join(' · ') ?? item.description,
      })),
      iconCards: true,
      variant: 'cards',
    },
    { ...process, variant: 'agent-process' },
    { ...technologies, variant: 'agent-toolkit' },
    { ...whyChoose, variant: 'why' },
  ] satisfies readonly AiServiceSection[],
};

export function PromptCodingPage() {
  return <AiLifecycleServicePage content={pageContent} />;
}
