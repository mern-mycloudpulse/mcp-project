import { AiSoftwareDevelopmentPage } from '@/components/pulse-ai/AiSoftwareDevelopmentPage';
import { aiSoftwareDevelopmentPage } from '@/data/pulse-ai/aiSpecialistServicePages';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  'AI Software Development Services | AI Solutions Company',
  'Build intelligent applications, machine learning systems, automation solutions, and custom AI software with MyCloudPulse.',
  '/ai-software-development-services',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={aiSoftwareDevelopmentPage.hero.image} fetchPriority="high" />
      <AiSoftwareDevelopmentPage />
    </>
  );
}