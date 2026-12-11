import { AiAgentDevelopmentPage } from '@/components/pulse-ai/AiAgentDevelopmentPage';
import { pageMetadata } from '@/seo/metadata';

const HERO_IMAGE = '/images/pulseAi/ai-agent-development/hero-img.webp';

export const metadata = pageMetadata(
  'AI Agent Development Services | Intelligent AI Agents',
  'Build autonomous, secure AI agents for intelligent automation, decision-making, enterprise integrations, and multi-agent workflows with MyCloudPulse.',
  '/ai-agent-development',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={HERO_IMAGE} fetchPriority="high" />
      <AiAgentDevelopmentPage />
    </>
  );
}
