import { AiDevelopmentPage } from '@/components/pulse-ai/AiDevelopmentPage';
import { pageMetadata } from '@/seo/metadata';

const HERO_IMAGE = '/images/pulseAi/ai-development/ai-consulting-hero-banner.webp';

export const metadata = pageMetadata(
  'AI Consulting Services',
  'Transform your company into a growth engine by putting AI to work for you. Maximise productivity with AI-powered automation and add a personal touch to every client encounter with the help of leading AI consulting services.',
  '/ai-development',
);
export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={HERO_IMAGE} fetchPriority="high" />
      <AiDevelopmentPage />
    </>
  );
}
