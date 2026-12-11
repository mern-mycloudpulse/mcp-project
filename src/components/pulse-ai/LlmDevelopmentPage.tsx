import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { llmDevelopmentPage as content } from '@/data/pulse-ai/llmDevelopmentPage';
import type { AiLifecyclePageData } from '@/data/pulse-ai/aiLifecycleServicePages';

const pageContent: AiLifecyclePageData = {
  slug: 'llm-development-services',
  hero: {
    title: content.hero.title,
    description: content.hero.paragraphs.join(' '),
    cta: content.hero.cta,
    image: '/images/pulseAi/llm-development-services/banner.webp',
  },
  sections: [
    {
      eyebrow: 'Business value',
      title: content.benefits.title,
      paragraphs: [content.benefits.description, content.benefits.highlight.description],
      visual: {
        src: '/images/pulseAi/llm-development-services/llm-studio-hero.webp',
        alt: 'Enterprise LLM studio showing secure knowledge, model configuration and intelligent application workflows',
        width: 1600,
        height: 900,
      },
      variant: 'split',
    },
    {
      eyebrow: 'From strategy to production',
      title: content.services.title,
      description: content.services.description,
      items: content.services.items,
      iconCards: true,
      variant: 'cards',
    },
    {
      eyebrow: 'A clear path to production',
      title: content.process.title,
      description: content.process.description,
      items: content.process.items,
      variant: 'agent-process',
    },
    {
      eyebrow: 'Proven AI frameworks',
      title: content.tech.title,
      description: content.tech.closing,
      items: [
        { title: 'TensorFlow', description: 'Production-ready training, optimization and deployment for scalable language-model workloads.' },
        { title: 'PyTorch', description: 'Flexible model research, fine-tuning and evaluation for advanced LLM applications.' },
        { title: 'Keras', description: 'Rapid neural-network prototyping with a clean, reliable development workflow.' },
      ],
      variant: 'agent-toolkit',
    },
    {
      eyebrow: 'A partner beyond launch',
      title: content.why.title,
      items: content.why.items,
      variant: 'why',
    },
  ],
  industries: {
    title: content.benefits.highlight.title,
    description: content.benefits.highlight.description,
    items: content.benefits.industries,
  },
  faqs: content.faqs,
  conclusion: {
    title: content.why.ctaTitle,
    paragraphs: [content.why.ctaDescription],
    cta: content.why.cta,
  },
};

export function LlmDevelopmentPage() {
  return <AiLifecycleServicePage content={pageContent} />;
}
