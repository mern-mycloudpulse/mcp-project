'use client';

import { aiAgentDevelopmentPage as content } from '@/data/pulse-ai/aiAgentDevelopmentPage';
import { AiPulseOverviewSection } from '@/components/pulse-ai/AiPulseOverviewSection';

type OverviewVisual = { src: string; alt: string; width: number; height: number };

type AiAgentOverviewSectionProps = {
  eyebrow?: string;
  title?: string;
  paragraphs?: readonly string[];
  visual?: OverviewVisual;
  headingId?: string;
};

const defaultVisual: OverviewVisual = {
  src: '/images/pulseAi/ai-agent-development/agent-orchestration-hero.webp',
  alt: 'AI agent orchestration dashboard showing planning, research, data and action agents connected to business tools',
  width: 1600,
  height: 900,
};

export function AiAgentOverviewSection({
  eyebrow = 'Intelligence that acts',
  title = content.overview.title,
  paragraphs = content.overview.paragraphs,
  visual = defaultVisual,
  headingId = 'agent-overview-title',
}: AiAgentOverviewSectionProps = {}) {
  return (
    <AiPulseOverviewSection
      eyebrow={eyebrow}
      title={title}
      paragraphs={paragraphs}
      visual={visual}
      headingId={headingId}
    />
  );
}
