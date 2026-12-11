import { AiChatbotDevelopmentPage } from '@/components/pulse-ai/AiChatbotDevelopmentPage';
import { pageMetadata } from '@/seo/metadata';

const HERO_IMAGE = '/images/pulseAi/ai-chatbot-development-services/banner.webp';

export const metadata = pageMetadata(
  'AI Chatbot Development Services | Custom AI Chatbots',
  'Build secure, intelligent AI chatbots for customer support, business automation, and enterprise integrations with MyCloudPulse.',
  '/ai-chatbot-development-services',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={HERO_IMAGE} fetchPriority="high" />
      <AiChatbotDevelopmentPage />
    </>
  );
}
