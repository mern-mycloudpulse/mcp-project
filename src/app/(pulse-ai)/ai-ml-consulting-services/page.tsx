import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { aiMlConsultingPage } from '@/data/pulse-ai/aiSpecialistServicePages';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  'AI Consulting Services for Businesses',
  'MyCloudPulse offers practical AI and ML consulting services to help businesses plan, build, integrate, and scale intelligent solutions.',
  '/ai-ml-consulting-services',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={aiMlConsultingPage.hero.image} fetchPriority="high" />
      <AiLifecycleServicePage content={aiMlConsultingPage} />
    </>
  );
}
