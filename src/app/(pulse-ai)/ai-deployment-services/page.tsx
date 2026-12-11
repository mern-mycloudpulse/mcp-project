import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { aiDeploymentPage } from '@/data/pulse-ai/aiLifecycleServicePages';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  'AI Deployment Services | Production-Ready AI Systems',
  'Deploy secure, scalable AI models across cloud, on-premise, edge, API, and hybrid environments with production monitoring and optimization.',
  '/ai-deployment-services',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={aiDeploymentPage.hero.image} fetchPriority="high" />
      <AiLifecycleServicePage content={aiDeploymentPage} />
    </>
  );
}
