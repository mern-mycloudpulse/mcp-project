import { createLegacySeoPage } from './createLegacySeoPage';

export const offPageSeoPage = createLegacySeoPage({
  path: '/digital/off-page-seo-and-link-building',
  seoTitle: 'Off-Page SEO & Link Building Services | MyCloudPulse Technology',
  seoDescription: 'Explore off-page SEO and link building services from MyCloudPulse. Discover practical audits, clear roadmaps, implementation support, and performance reporting tailored to your goals.',
  serviceName: 'Off-Page SEO & Link Building Services',
  serviceNameLower: 'off-page SEO and link building services',
  heroDescription: 'Build relevant digital authority through earned mentions, relationships, and content worth referencing.',
  imageAlt: 'Off-page SEO authority, outreach, and link-earning strategy',
  heroImage: '/images/digital/off-page-seo-and-link-building/hero.webp',
  introImage: '/images/digital/off-page-seo-and-link-building/intro.webp',
  services: [
    {
      title: 'What off-page authority means',
      paragraphs: [
        'Search visibility is influenced by signals beyond a company website, but no legitimate provider can promise a ranking from a fixed number of backlinks.',
        'We focus on relevance, editorial context, source quality, and brand trustworthiness—preferring strong references over large directory lists.',
      ],
    },
    {
      title: 'Backlink profile assessment',
      paragraphs: [
        'We review referring domains, link context, destination pages, anchor patterns, and changes over time.',
        'The assessment identifies genuine opportunities and potential risks without treating every unfamiliar link as toxic.',
      ],
    },
    {
      title: 'Digital PR and editorial outreach',
      paragraphs: [
        'Journalists and specialist publications need useful information, not generic promotional emails. We develop angles around data, expert commentary, and practical resources.',
        'Outreach is tailored to the publication and respects editorial independence; coverage is never guaranteed.',
      ],
    },
    {
      title: 'Resource-led link earning',
      paragraphs: [
        'Tools, explainers, research summaries, and original studies can attract citations when they solve real problems.',
        'We select formats based on audience demand and the company’s ability to maintain accuracy.',
      ],
    },
    {
      title: 'Partnerships and local citations',
      paragraphs: [
        'Relevant partners, suppliers, industry bodies, and local organizations may provide legitimate references with consistent business details.',
        'We avoid irrelevant directories, paid link networks, automated comment spam, and reciprocal exchanges designed mainly to manipulate rankings.',
      ],
    },
    {
      title: 'Reporting quality over quantity',
      paragraphs: [
        'Reporting distinguishes newly earned links, lost references, brand mentions, referral visits, and organic landing-page outcomes.',
        'We review whether links are relevant and whether they send qualified visitors—treating third-party authority scores as estimates, not guarantees.',
      ],
    },
  ],
});
