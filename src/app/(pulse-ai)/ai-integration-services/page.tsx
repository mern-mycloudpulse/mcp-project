import { AiIntegrationServicesPage } from '@/components/pulse-ai/AiIntegrationServicesPage';
import { pageMetadata } from '@/seo/metadata';

const HERO_IMAGE = '/images/pulseAi/ai-integration-services/ai-integration-hero-v2.webp';

export const metadata = pageMetadata(
  'AI Integration Services | Connect AI to Your Systems',
  'Integrate AI into applications, data platforms, cloud systems, and business workflows with secure, scalable AI integration services from MyCloudPulse.',
  '/ai-integration-services',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={HERO_IMAGE} fetchPriority="high" />
      <AiIntegrationServicesPage />
    </>
  );
}
