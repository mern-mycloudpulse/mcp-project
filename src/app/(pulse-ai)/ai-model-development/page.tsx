import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { aiModelPage } from '@/data/pulse-ai/aiLifecycleServicePages';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  'AI Model Development Services | Custom AI Models',
  'Build custom AI and machine learning models for predictive analytics, NLP, computer vision, recommendations, fraud detection, and forecasting.',
  '/ai-model-development',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={aiModelPage.hero.image} fetchPriority="high" />
      <AiLifecycleServicePage content={aiModelPage} />
    </>
  );
}
