import { PromptCodingPage } from '@/components/pulse-ai/PromptCodingPage';
import { promptCodingPage } from '@/data/pulse-ai/aiSpecialistServicePages';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  'Prompt Coding Services | AI Prompt Engineering Experts',
  'Boost AI performance with expert prompt coding services by MyCloudPulse. Build custom prompts, automation workflows, and scalable AI solutions.',
  '/prompt-coding-services',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={promptCodingPage.hero.image} fetchPriority="high" />
      <PromptCodingPage />
    </>
  );
}
