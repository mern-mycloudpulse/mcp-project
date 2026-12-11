import { LlmDevelopmentPage } from '@/components/pulse-ai/LlmDevelopmentPage';
import { pageMetadata } from '@/seo/metadata';

const HERO_IMAGE = '/images/pulseAi/llm-development-services/banner.webp';

export const metadata = pageMetadata(
  'Custom LLM Development Services',
  'Build, fine-tune, integrate, and maintain secure large language model solutions with MyCloudPulse’s end-to-end LLM development services.',
  '/llm-development-services',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={HERO_IMAGE} fetchPriority="high" />
      <LlmDevelopmentPage />
    </>
  );
}
