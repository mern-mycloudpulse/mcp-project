'use client';

import { aiAgentDevelopmentPage as content } from '@/data/pulse-ai/aiAgentDevelopmentPage';
import { AiPulseTechStackSection } from '@/components/pulse-ai/AiPulseTechStackSection';

type ToolkitItem = string | { readonly title: string; readonly description?: string };

type AiAgentToolkitSectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: readonly ToolkitItem[];
  headingId?: string;
  visualSrc?: string;
  columns?: 2 | 3;
  fourEight?: boolean;
  showcase?: boolean;
  showVisual?: boolean;
};

export function AiAgentToolkitSection({
  eyebrow = content.technology.eyebrow,
  title = content.technology.title,
  description = content.technology.description,
  items = content.technology.items,
  headingId = 'agent-tech-title',
}: AiAgentToolkitSectionProps = {}) {
  return (
    <AiPulseTechStackSection
      eyebrow={eyebrow}
      title={title}
      description={description}
      items={items}
      headingId={headingId}
    />
  );
}
