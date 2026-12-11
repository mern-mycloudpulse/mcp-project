import { GenerativeAiPage } from '@/components/pulse-ai/GenerativeAiPage';
import { pageMetadata } from '@/seo/metadata';

const HERO_IMAGE = '/images/pulseAi/generative-ai-development/banner.webp';

export const metadata = pageMetadata(
  'Generative AI Development Services',
  'Design and develop generative AI solutions with MyCloudPulse, including AI chatbots, copilots, content platforms, image generation, and business automation.',
  '/generative-ai-development',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={HERO_IMAGE} fetchPriority="high" />
      <GenerativeAiPage />
    </>
  );
}
