import { AiMobileAppDevelopmentPage } from '@/components/pulse-ai/AiMobileAppDevelopmentPage';
import { pageMetadata } from '@/seo/metadata';

const HERO_IMAGE = '/images/pulseAi/ai-mobile-app-development-services/hero_section.webp';

export const metadata = pageMetadata(
  'AI-Powered Mobile App Development Services',
  'Build intelligent Android and iOS applications with AI assistants, machine learning, predictive analytics, computer vision, and personalized user experiences.',
  '/ai-mobile-app-development-services',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={HERO_IMAGE} fetchPriority="high" />
      <AiMobileAppDevelopmentPage />
    </>
  );
}
