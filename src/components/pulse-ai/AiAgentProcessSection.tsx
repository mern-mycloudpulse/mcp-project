'use client';

import { aiAgentDevelopmentPage as content } from '@/data/pulse-ai/aiAgentDevelopmentPage';
import { AiPulseProcessSection } from '@/components/pulse-ai/AiPulseProcessSection';

type ProcessItem = { readonly title: string; readonly description: string };

type AiAgentProcessSectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: readonly ProcessItem[];
  headingId?: string;
  layout?: 'six' | 'three' | 'four' | 'seven';
  showNumbers?: boolean;
  fullWidthDescription?: boolean;
  contentSized?: boolean;
  equalRowHeight?: boolean;
};

export function AiAgentProcessSection({
  eyebrow = 'A clear path to production',
  title = content.process.title,
  description = content.process.description,
  items = content.process.items,
  headingId = 'agent-process-title',
}: AiAgentProcessSectionProps = {}) {
  return (
    <AiPulseProcessSection
      eyebrow={eyebrow}
      title={title}
      description={description}
      items={items}
      headingId={headingId}
    />
  );
}
