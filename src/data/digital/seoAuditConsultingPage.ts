import { createDocumentDigitalPage } from './createDocumentDigitalPage';

export const seoAuditConsultingPage = createDocumentDigitalPage({
  path: '/digital/seo-audit-and-consulting',
  seoTitle: 'SEO Audit & Consulting Services | MyCloudPulse',
  seoDescription: 'Identify technical, content and authority issues with a prioritized SEO audit and practical consulting roadmap.',
  serviceName: 'SEO Audit & Consulting Services',
  serviceNameLower: 'seo audit & consulting services',
  heroDescription: 'Identify technical, content and authority issues with a prioritized SEO audit and practical consulting roadmap.',
  imageAlt: 'SEO audit findings, priorities and implementation consulting roadmap',
  capabilities: [
    { title: 'What a comprehensive SEO audit reveals', mode: 0 },
    { title: 'Discovery and stakeholder interviews', mode: 1 },
    { title: 'Crawlability and indexation assessment', mode: 2 },
    { title: 'Site architecture and internal links', mode: 3 },
    { title: 'Core Web Vitals and mobile experience', mode: 4 },
    { title: 'Content quality and search intent', mode: 0 },
    { title: 'Structured data and search appearance', mode: 1 },
    { title: 'Backlink risk and authority review', mode: 2 },
    { title: 'Competitor and opportunity analysis', mode: 3 },
    { title: 'Prioritization and implementation governance', mode: 4 },
  ],
  deliverables: [
    'Collect access to analytics, Search Console and representative website templates.',
    'Crawl key site sections and reconcile indexable URLs with XML sitemaps and canonicals.',
    'Investigate redirects, status codes, duplicate pages and JavaScript rendering dependencies.',
    'Review page experience with field data and reproducible performance diagnostics.',
    'Map keywords and search intent to existing landing pages to find gaps and cannibalization.',
    'Score findings by impact, confidence, effort, ownership and implementation dependencies.',
  ],
  scenarios: [
    'Website migration due diligence',
    'Traffic decline investigation',
    'Enterprise multi-team SEO assessment',
  ],
  faqs: [
    { q: 'How soon should we expect results?', a: 'Timelines vary with the starting position, competitive environment, release cadence and measurement quality. Some implementation milestones are immediate, but meaningful organic or behavioral trends may require several reporting periods. We agree realistic checkpoints rather than promising fixed outcomes.' },
    { q: 'Do we need to rebuild our existing assets?', a: 'Not necessarily. We first inspect what already works and identify the smallest changes likely to remove material barriers. Some programs need structural improvements; others benefit more from clearer messaging, better metadata, improved creative assets or stronger internal processes.' },
    { q: 'Can this work alongside paid marketing?', a: 'Yes. Organic and paid activity can share audience research and conversion insights while remaining separately measurable. Coordinated reporting helps teams understand where channels complement one another without attributing every result to the last interaction.' },
    { q: 'What access will your team require?', a: 'Access depends on scope. It may include read-only analytics, platform consoles, website content management, relevant design files and stakeholder interviews. Permissions should follow least-privilege principles and can be expanded only when implementation requires them.' },
    { q: 'How do you decide what to prioritize?', a: 'We consider business impact, user value, evidence strength, implementation effort and risk. We document assumptions and review the backlog with the client so priorities reflect commercial constraints as well as technical opportunity.' },
    { q: 'Will you guarantee rankings or conversions?', a: 'No. Search and recommendation platforms are independent systems, and user behavior cannot be guaranteed. We commit to sound methods, clear deliverables, ethical practices and transparent reporting.' },
  ],
});
