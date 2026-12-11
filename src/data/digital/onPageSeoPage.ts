import { createLegacySeoPage } from './createLegacySeoPage';

export const onPageSeoPage = createLegacySeoPage({
  path: '/digital/on-page-seo',
  seoTitle: 'On-Page SEO Services | MyCloudPulse Technology',
  seoDescription: 'Explore on-page SEO services from MyCloudPulse. Discover practical audits, clear roadmaps, implementation support, and performance reporting tailored to your goals.',
  serviceName: 'On-Page SEO Services',
  serviceNameLower: 'on-page SEO services',
  heroDescription: 'Make every important page easier to understand, more useful to visitors, and better aligned with search intent.',
  imageAlt: 'On-page SEO content, metadata, and internal-link optimization planning',
  services: [
    {
      title: 'Keyword and intent mapping',
      paragraphs: [
        'Each page needs a clear primary job. We group related queries by intent, then assign them to suitable landing pages instead of creating competing URLs.',
        'The mapping considers business relevance, audience vocabulary, and content gaps—and identifies when a new page is unnecessary.',
      ],
    },
    {
      title: 'Titles, headings, and descriptions',
      paragraphs: [
        'Titles should describe the page accurately and communicate a reason to click. Heading hierarchies organize information for scanning and accessibility.',
        'Meta descriptions are concise summaries, not ranking promises. We write for clarity and relevance, not repetitive keyword density.',
      ],
    },
    {
      title: 'Content quality and completeness',
      paragraphs: [
        'A strong service page explains the problem, approach, deliverables, practical trade-offs, and next step—replacing vague claims with specific explanations.',
        'Supporting examples and visuals are included where they help understanding. Claims about results should be verifiable.',
      ],
    },
    {
      title: 'Internal linking and user journeys',
      paragraphs: [
        'Contextual links connect readers to related services, guides, and contact points with anchor text that indicates the destination.',
        'We design journeys for researchers, evaluators, and buyers so visitors can continue without getting lost.',
      ],
    },
    {
      title: 'Images, media, and accessibility',
      paragraphs: [
        'Descriptive alternative text, meaningful filenames, and properly sized media improve usability on every device.',
        'Accessible content benefits assistive-technology users and often leads to clearer structure for everyone.',
      ],
    },
    {
      title: 'Refreshes and testing',
      paragraphs: [
        'Optimization is not a one-time checklist. We monitor query shifts, engagement, lead quality, and content freshness.',
        'Changes are documented so the team can separate useful improvements from seasonal movement.',
      ],
    },
  ],
});
