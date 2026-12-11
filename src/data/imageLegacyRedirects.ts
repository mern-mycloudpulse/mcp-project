/**
 * Permanent redirects for images renamed to WebP or moved under /images/pulseAi/.
 * Keeps crawlers and old bookmarks from hitting 404s after the format migration.
 */
export const imageLegacyRedirects: Array<{
  source: string;
  destination: string;
  permanent: true;
}> = [
  // Life @ MyCloudPulse
  {
    source: '/images/life-at-mycloudpulse/2026/pushkar-trip.jpg',
    destination: '/images/life-at-mycloudpulse/2026/pushkar-trip.webp',
    permanent: true,
  },
  {
    source: '/images/life-at-mycloudpulse/2026/pushkar-trip.jpeg',
    destination: '/images/life-at-mycloudpulse/2026/pushkar-trip.webp',
    permanent: true,
  },
  {
    source: '/images/life-at-mycloudpulse/2025/womens-day.jpg',
    destination: '/images/life-at-mycloudpulse/2025/womens-day.webp',
    permanent: true,
  },
  {
    source: '/images/life-at-mycloudpulse/2026/womens-day.jpg',
    destination: '/images/life-at-mycloudpulse/2026/womens-day.webp',
    permanent: true,
  },

  // PulseAI — old extensions at current folders
  {
    source: '/images/pulseAi/ai-development/ai-operations-hero.png',
    destination: '/images/pulseAi/ai-development/ai-operations-hero.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-development/ai-operations-hero.jpg',
    destination: '/images/pulseAi/ai-development/ai-operations-hero.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-development/ai-delivery-workspace.png',
    destination: '/images/pulseAi/ai-development/ai-delivery-workspace.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-development/ai-delivery-workspace.jpg',
    destination: '/images/pulseAi/ai-development/ai-delivery-workspace.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-agent-development/ai-toolkit-stack-v2.png',
    destination: '/images/pulseAi/ai-agent-development/ai-toolkit-stack-v2.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-agent-development/ai-toolkit-stack-v2.jpg',
    destination: '/images/pulseAi/ai-agent-development/ai-toolkit-stack-v2.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-integration-services/ai-integration-hero-v2.png',
    destination: '/images/pulseAi/ai-integration-services/ai-integration-hero-v2.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-integration-services/ai-integration-hero-v2.jpg',
    destination: '/images/pulseAi/ai-integration-services/ai-integration-hero-v2.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-ml-consulting-services/ai-ml-consulting-business-impact.png',
    destination: '/images/pulseAi/ai-ml-consulting-services/ai-ml-consulting-business-impact.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-ml-consulting-services/ai-ml-consulting-business-impact.jpg',
    destination: '/images/pulseAi/ai-ml-consulting-services/ai-ml-consulting-business-impact.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/prompt-coding-services/prompt-technology-ecosystem-v2.png',
    destination: '/images/pulseAi/prompt-coding-services/prompt-technology-ecosystem-v2.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/prompt-coding-services/prompt-technology-ecosystem-v2.jpg',
    destination: '/images/pulseAi/prompt-coding-services/prompt-technology-ecosystem-v2.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-chatbot-development-services/banner.jpg',
    destination: '/images/pulseAi/ai-chatbot-development-services/banner.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-chatbot-development-services/banner.png',
    destination: '/images/pulseAi/ai-chatbot-development-services/banner.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-software-development-services/banner.jpg',
    destination: '/images/pulseAi/ai-software-development-services/banner.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-software-development-services/banner.png',
    destination: '/images/pulseAi/ai-software-development-services/banner.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-deployment-services/hero_section.png',
    destination: '/images/pulseAi/ai-deployment-services/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-deployment-services/hero_section.jpg',
    destination: '/images/pulseAi/ai-deployment-services/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-integration-services/hero_section.png',
    destination: '/images/pulseAi/ai-integration-services/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-ml-consulting-services/hero_section.png',
    destination: '/images/pulseAi/ai-ml-consulting-services/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-model-development/hero_section.png',
    destination: '/images/pulseAi/ai-model-development/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/pulseAi/ai-mobile-app-development-services/hero_section.png',
    destination: '/images/pulseAi/ai-mobile-app-development-services/hero_section.webp',
    permanent: true,
  },

  // Legacy /images/services/ai-* folders → /images/pulseAi/
  {
    source: '/images/services/ai-deployment-services/hero_section.png',
    destination: '/images/pulseAi/ai-deployment-services/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-deployment-services/hero_section.webp',
    destination: '/images/pulseAi/ai-deployment-services/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-integration-services/ai-integration-hero-v2.webp',
    destination: '/images/pulseAi/ai-integration-services/ai-integration-hero-v2.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-integration-services/ai-integration-hero-v2.png',
    destination: '/images/pulseAi/ai-integration-services/ai-integration-hero-v2.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-integration-services/hero_section.webp',
    destination: '/images/pulseAi/ai-integration-services/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-ml-consulting-services/hero_section.webp',
    destination: '/images/pulseAi/ai-ml-consulting-services/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-ml-consulting-services/hero_section.png',
    destination: '/images/pulseAi/ai-ml-consulting-services/hero_section.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-ml-consulting-services/ai-ml-consulting-business-impact.webp',
    destination: '/images/pulseAi/ai-ml-consulting-services/ai-ml-consulting-business-impact.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-development/ai-operations-hero.png',
    destination: '/images/pulseAi/ai-development/ai-operations-hero.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-development/ai-operations-hero.webp',
    destination: '/images/pulseAi/ai-development/ai-operations-hero.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-development/ai-delivery-workspace.webp',
    destination: '/images/pulseAi/ai-development/ai-delivery-workspace.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-agent-development/ai-toolkit-stack-v2.png',
    destination: '/images/pulseAi/ai-agent-development/ai-toolkit-stack-v2.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-agent-development/ai-toolkit-stack-v2.webp',
    destination: '/images/pulseAi/ai-agent-development/ai-toolkit-stack-v2.webp',
    permanent: true,
  },
  {
    source: '/images/services/prompt-coding-services/prompt-technology-ecosystem-v2.webp',
    destination: '/images/pulseAi/prompt-coding-services/prompt-technology-ecosystem-v2.webp',
    permanent: true,
  },
  {
    source: '/images/services/prompt-coding-services/prompt-technology-ecosystem-v2.png',
    destination: '/images/pulseAi/prompt-coding-services/prompt-technology-ecosystem-v2.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-chatbot-development-services/banner.jpg',
    destination: '/images/pulseAi/ai-chatbot-development-services/banner.webp',
    permanent: true,
  },
  {
    source: '/images/services/ai-chatbot-development-services/banner.webp',
    destination: '/images/pulseAi/ai-chatbot-development-services/banner.webp',
    permanent: true,
  },
];
