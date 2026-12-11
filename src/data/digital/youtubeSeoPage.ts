import { createDocumentDigitalPage } from './createDocumentDigitalPage';

export const youtubeSeoPage = createDocumentDigitalPage({
  path: '/digital/youtube-seo',
  seoTitle: 'YouTube SEO Services | MyCloudPulse',
  seoDescription: 'Reach relevant viewers with YouTube keyword research, video optimization, channel architecture and audience-focused measurement.',
  serviceName: 'YouTube SEO Services',
  serviceNameLower: 'youtube seo services',
  heroDescription: 'Reach relevant viewers with YouTube keyword research, video optimization, channel architecture and audience-focused measurement.',
  imageAlt: 'YouTube search discovery, channel architecture and video performance planning',
  capabilities: [
    { title: 'YouTube search and recommendation discovery', mode: 0 },
    { title: 'Audience personas and video intent', mode: 1 },
    { title: 'Channel positioning and content pillars', mode: 2 },
    { title: 'Topic and keyword research', mode: 3 },
    { title: 'Titles, thumbnails and packaging', mode: 4 },
    { title: 'Descriptions, chapters and accessibility', mode: 0 },
    { title: 'Playlists and internal discovery', mode: 1 },
    { title: 'Retention and viewer satisfaction', mode: 2 },
    { title: 'Publishing cadence and distribution', mode: 3 },
    { title: 'Analytics and iteration', mode: 4 },
  ],
  deliverables: [
    'Research informational, comparison and transactional searches relevant to the audience.',
    'Build an editorial calendar around repeatable video series rather than isolated uploads.',
    'Create clear titles and thumbnails that match the actual content and avoid clickbait.',
    'Structure opening hooks, chapters and calls to action for viewer comprehension.',
    'Connect related videos through playlists, end screens and pinned comments.',
    'Measure impressions, click-through rate, watch time, retention and downstream leads.',
  ],
  scenarios: [
    'Software product walkthrough channel',
    'Professional education channel',
    'Local service business channel',
  ],
  faqs: [
    {
      q: 'How soon should we expect results?',
      a: 'Timelines vary with the starting position, competitive environment, release cadence and measurement quality. Some implementation milestones are immediate, but meaningful organic or behavioral trends may require several reporting periods. We agree realistic checkpoints rather than promising fixed outcomes.',
    },
    {
      q: 'Do we need to rebuild our existing assets?',
      a: 'Not necessarily. We first inspect what already works and identify the smallest changes likely to remove material barriers. Some programs need structural improvements; others benefit more from clearer messaging, better metadata, improved creative assets or stronger internal processes.',
    },
    {
      q: 'Can this work alongside paid marketing?',
      a: 'Yes. Organic and paid activity can share audience research and conversion insights while remaining separately measurable. Coordinated reporting helps teams understand where channels complement one another without attributing every result to the last interaction.',
    },
    {
      q: 'What access will your team require?',
      a: 'Access depends on scope. It may include read-only analytics, platform consoles, website content management, relevant design files and stakeholder interviews. Permissions should follow least-privilege principles and can be expanded only when implementation requires them.',
    },
    {
      q: 'How do you decide what to prioritize?',
      a: 'We consider business impact, user value, evidence strength, implementation effort and risk. We document assumptions and review the backlog with the client so priorities reflect commercial constraints as well as technical opportunity.',
    },
    {
      q: 'Will you guarantee rankings or conversions?',
      a: 'No. Search and recommendation platforms are independent systems, and user behavior cannot be guaranteed. We commit to sound methods, clear deliverables, ethical practices and transparent reporting.',
    },
  ],
});
