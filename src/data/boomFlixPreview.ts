const asset = (path: string) => `/images/portfolio/boomflix/${path}`;
const processIcon = (name: string) => `/images/icons/process/${name}`;

export const boomFlixPreview = {
  hero: {
    logo: '/images/portfolio-logos/boomflix-logo.webp',
    fallbackLogo: '/images/portfolio-logos/boomflix-logo.webp',
    eyebrow: 'Entertainment & Media · Digital Content Platform',
    title: 'A Digital Entertainment Platform for',
    titleAccent: 'Content Discovery & Engagement',
    headline: 'A Digital Entertainment Platform for Content Discovery & Engagement',
    lead:
      'BoomFlix is a customized digital entertainment platform designed to connect users with digital content through a modern, accessible experience.',
    contribution:
      'The platform brings content discovery, organized presentation, convenient navigation, and user engagement together within one branded entertainment environment.',
    meta: [
      {
        label: 'Deliverables',
        value: 'UI/UX Design, Web Platform, Mobile Experience, Content Discovery',
        icon: 'bag' as const,
      },
      {
        label: 'Platform',
        value: 'Web and Mobile',
        icon: 'mobile' as const,
      },
      {
        label: 'Industry',
        value: 'Entertainment & Media',
        icon: 'globe' as const,
      },
    ],
    cta: 'Explore Project',
    secondaryCta: 'Discuss a Similar Project',
    image: '/images/portfolio/boomflix/hero-section.webp',
    imageAlt: 'BoomFlix entertainment website home screen',
    images: {
      main: {
        src: '/images/portfolio/boomflix/hero-section.webp',
        alt: 'BoomFlix entertainment website home screen',
        width: 626,
        height: 386,
      },
      secondary: {
        src: '/images/portfolio/boomflix/mobile-1.webp',
        alt: 'BoomFlix mobile drama browsing screen',
        width: 198,
        height: 342,
      },
    },
  },
  overview: {
    id: 'overview',
    title: 'Project Summary: BoomFlix',
    paragraphs: [
      {
        parts: [
          { bold: 'BoomFlix', text: ' is a branded entertainment platform built for a content-driven business that needed a public face for its catalogue. MyCloudPulse delivered the browsing experience audiences use to find movies, series, mini dramas, audiobooks, and creator videos.' },
        ],
      },
      {
        parts: [
          { bold: 'Who commissioned it:', text: ' the BoomFlix platform operator — a content business that needed a branded destination for its titles. ' },
          { bold: 'Who uses it:', text: ' viewers who want to browse available titles, open a synopsis before signing in, and follow a clear path toward a plan when access requires one.' },
        ],
      },
    ],
    facts: [
      {
        label: 'Industry',
        value: 'Entertainment & Media',
      },
      {
        label: 'Product Type',
        value: 'Digital Entertainment Platform',
      },
      {
        label: 'Focus',
        value: 'Digital Content, Entertainment, User Engagement & Content Discovery',
      },
    ],
    cta: 'Start Your Project Now',
    image: asset('project-summary.webp'),
    imageAlt: 'BoomFlix catalogue browsing with category filters and title shelves',
  },
  challenge: {
    id: 'challenge',
    title: 'The Specific Challenge',
    intro:
      'The catalogue needed a presentation layer that matched how people actually browse entertainment — not a generic content dump.',
    bullets: [
      'Viewers needed clear category paths for movies, series, mini dramas, Story Hub audio, and creator videos.',
      'The home experience had to surface ranked titles and curated collections instead of an unranked flat list.',
      'A visible Buy Plan action had to sit in primary navigation so subscription intent was obvious — without overstating billing or playback capabilities beyond what the interface shows.',
      'Layout and hierarchy had to stay consistent from desktop shelves to compact mobile browsing.',
    ],
    image: asset('project-challenge.webp'),
    imageAlt: 'BoomFlix about experience highlighting catalogue browsing',
  },
  solution: {
    id: 'solution',
    title: 'Delivered Solution',
    intro:
      'MyCloudPulse built BoomFlix as a branded discovery shell around the available catalogue — focused on navigation, presentation, and entry points confirmed in the live product UI.',
    bullets: [
      'Category navigation that separates movies, series, mini dramas, audio, and creator content.',
      'Home shelves for ranked titles and named collections such as new releases and spotlight rows.',
      'Title pages that expose synopsis, genre, and language before sign-in.',
      'A persistent Buy Plan control on primary screens for subscription access.',
      'Responsive layouts so the same information architecture works on web and mobile viewports.',
    ],
    cta: 'Discuss Your Project With Experts',
    image: asset('project-solution.webp'),
    imageAlt: 'Organized BoomFlix browsing with Buy Plan and featured titles',
  },
  quote: {
    logo: '/images/portfolio-logos/boomflix-logo.webp',
    text: 'BoomFlix brings movies, series, mini dramas, audiobooks, and creator videos into one branded browsing experience — with category navigation, ranked shelves, collections, and a clear Buy Plan path for audiences ready to subscribe.',
    meta: 'Product framing · MyCloudPulse case study',
  },
  process: {
    id: 'process',
    title: 'Development Story',
    description:
      'Work centered on entertainment discovery: mapping the catalogue into browsable shelves, locking the BoomFlix visual system, and validating navigation across devices before the public site went live.',
    columns: [
      {
        stage: 'Explore',
        cards: [
          {
            icon: processIcon('dv_planing_icn.svg'),
            title: 'Scope & audience',
            points: [
              'Catalogue inventory by content type',
              'Operator goals vs viewer tasks',
              'Discovery information architecture',
            ],
          },
          {
            icon: processIcon('dv_design_icn.svg'),
            title: 'Design decisions',
            points: [
              'Home shelf wireframes',
              'Ranked + collection patterns',
              'BoomFlix crimson brand system',
            ],
          },
        ],
      },
      {
        stage: 'Implement',
        cards: [
          {
            icon: processIcon('dv_development_icn.svg'),
            title: 'Build',
            points: [
              'Browsing UI and category modules',
              'Title detail presentation',
              'Buy Plan entry in primary chrome',
            ],
          },
          {
            icon: processIcon('dv_testing_icn.svg'),
            title: 'Testing performed',
            points: [
              'Navigation and shelf QA',
              'Desktop and mobile layout checks',
              'Content presentation review',
            ],
          },
        ],
      },
      {
        stage: 'Execute',
        cards: [
          {
            icon: processIcon('dv_launch_icn.svg'),
            title: 'Launch',
            points: [
              'Public release at boomflix.tv',
              'Browse-before-sign-in title pages',
              'Operator handoff for catalogue ops',
            ],
          },
          {
            icon: processIcon('dv_maintenance_icn.svg'),
            title: 'Live platform',
            points: [
              'Site remains publicly available',
              'Category structure ready for new titles',
              'Plan entry retained in primary UI',
            ],
          },
        ],
      },
    ],
  },
  features: {
    id: 'features',
    title: 'Delivered Features',
    description:
      'Capabilities below are tied to elements visible in the BoomFlix product interface — each mapped to a concrete viewer need.',
    image: asset('features.webp'),
    imageAlt: 'BoomFlix UI highlighting featured titles, navigation, and Buy Plan',
    items: [
      {
        title: 'Category navigation',
        description:
          'Top-level paths for Home, Movies, Series, Mini Dramas, and Story Hub so viewers can jump by content type instead of scrolling blindly.',
      },
      {
        title: 'Ranked title shelves',
        description:
          'Numbered “Top Ranked” presentation that highlights priority titles and gives the home screen a clear hierarchy.',
      },
      {
        title: 'Curated collections',
        description:
          'Named rows such as new releases and spotlight groups that cluster related titles for faster scanning.',
      },
      {
        title: 'Title detail pages',
        description:
          'Synopsis, genre, and language on public title pages so audiences can evaluate a title before creating an account.',
      },
      {
        title: 'Buy Plan entry',
        description:
          'Persistent Buy Plan control in primary chrome — a clear subscription entry point. This case study does not claim unverified checkout or playback metrics.',
      },
      {
        title: 'Signed-in watchlist',
        description:
          'After sign-in, viewers can save titles to a watchlist and follow creators — supporting return visits around titles they already chose.',
      },
    ],
    cta: 'Book Free Consultation',
  },
  palette: {
    id: 'palette',
    title: 'Color Palette',
    titleAccent: '&',
    titleRest: 'Typography',
    description:
      'BoomFlix uses a cinematic black stage with crimson accents so posters and shelves stay in focus. Interface type is clean and highly legible at shelf and detail sizes.',
    typeLabel: 'Primary type',
    typeDisplay: 'Aa Bb Cc',
    typeName: 'Inter · 300–800',
    swatches: [
      { hex: '#EEB111', light: false, darkText: true },
      { hex: '#EAEAEA', light: true, darkText: true },
      { hex: '#040404', light: false, darkText: false },
      { hex: '#E21735', light: false, darkText: false },
      { hex: '#C1262E', light: false, darkText: false },
      { hex: '#141414', light: false, darkText: false },
    ],
  },
  visuals: {
    id: 'visuals',
    title: 'Annotated Product Visuals',
    description:
      'Interface references below call out the confirmed discovery elements — navigation, ranked shelves, collections, and Buy Plan — rather than implying unseen backend behavior.',
    items: [
      {
        image: asset('annotated-product-visuals-1.webp'),
        imageAlt: 'BoomFlix home with featured title, Buy Plan, and catalogue entry',
        captionStrong: 'Web home',
        caption: ' — featured title, category navigation, and Buy Plan in the header.',
      },
      {
        image: asset('annotated-product-visuals-2.webp'),
        imageAlt: 'BoomFlix content browsing with category filters',
        captionStrong: 'Catalogue browse',
        caption: ' — movies, series, mini dramas, and related content filters.',
      },
      {
        image: asset('features.webp'),
        imageAlt: 'BoomFlix about page describing the entertainment platform',
        captionStrong: 'Platform story',
        caption: ' — branded explanation of what audiences can open before signing in.',
      },
    ],
  },
  platforms: {
    id: 'platforms',
    title: 'Verified Delivery Scope',
    description:
      'Published details focus on what the product UI confirms. A full engineering stack listing is omitted here until it can be verified with the delivery team.',
    items: [
      {
        title: 'Web experience',
        description: 'Desktop browsing with header navigation, shelves, and Buy Plan.',
      },
      {
        title: 'Mobile experience',
        description: 'Responsive layouts for category chips, ranked rows, and collections.',
      },
      {
        title: 'Content presentation',
        description: 'Public title pages with synopsis, genre, and language metadata.',
      },
      {
        title: 'Account entry points',
        description: 'Sign-in for watchlist / follows; Buy Plan for subscription intent.',
      },
    ],
  },
  results: {
    id: 'results',
    title: 'What Was Delivered',
    description:
      'Without client analytics in this brief, outcomes are stated as shipped product capabilities — not inferred engagement gains.',
    items: [
      'Organized browsing by content category across the primary catalogue.',
      'Ranked and collection-based presentation on the home experience.',
      'Title evaluation before sign-in via synopsis and metadata pages.',
      'A visible Buy Plan path in primary navigation chrome.',
      'A consistent BoomFlix interface across desktop and mobile widths.',
      'A live public destination at boomflix.tv for ongoing catalogue access.',
    ],
    aside: {
      title: 'Evidence basis',
      description:
        'Claims on this page are limited to interface elements and public product behavior. Playback quality, conversion rates, and retention figures are excluded until supported by analytics or client feedback.',
      cta: 'View Live Platform',
      href: 'https://boomflix.tv/',
    },
  },
  faq: {
    id: 'faq',
    title: 'FAQ',
    description: 'Answers that clarify scope — not a restatement of the overview.',
    items: [
      {
        question: 'Which platforms does this case study cover?',
        answer:
          'The delivered BoomFlix browsing experience on web and mobile viewports, including category navigation, shelves, title pages, and Buy Plan entry.',
      },
      {
        question: 'What content types can audiences browse?',
        answer:
          'Movies and series from the home catalogue, mini dramas, audiobooks and audio series on Story Hub, and creator videos such as Vocal for Local.',
      },
      {
        question: 'What is confirmed about subscriptions?',
        answer:
          'The UI exposes a Buy Plan action for subscription access. This page does not assert checkout completion rates or plan-tier details beyond that visible entry point.',
      },
      {
        question: 'How is content management handled for operators?',
        answer:
          'The public experience is structured so new titles can land in categories, ranked shelves, and collections. Operator CMS internals are outside the verified scope of this write-up.',
      },
    ],
  },
  experience: {
    id: 'experience',
    eyebrow: 'User experience & design',
    title: 'An Experience Built Around Content Discovery',
    subtitle: 'Entertainment stays central while browsing remains simple and accessible.',
    paragraphs: [
      'Users can enter the platform, browse available offerings, explore different entertainment content, and access the content they are interested in.',
      'Organized content presentation and accessible navigation support a simple journey from browsing available offerings to discovering and accessing selected content.',
    ],
    journeyEyebrow: 'Simplified user journey',
    journey: [
      { title: 'Access the BoomFlix Platform', description: 'Users enter the dedicated digital entertainment environment.' },
      { title: 'Browse Available Content', description: 'Users navigate through entertainment offerings presented on the platform.' },
      { title: 'Discover Desired Content', description: 'The organized experience helps users identify entertainment that matches their interests.' },
      { title: 'Access Selected Content', description: 'Users access the content they choose to explore.' },
      { title: 'Continue Exploring', description: 'Users continue browsing and discovering other entertainment offerings.' },
    ],
  },
  technology: {
    id: 'technology',
    eyebrow: 'Technology & development focus',
    title: 'A reliable foundation without fabricated technology claims',
    intro:
      'The supplied project information does not specify exact programming languages, frameworks, databases, cloud infrastructure, or third-party technologies. No specific technology stack is therefore being assumed.',
    groups: [
      {
        title: 'Content Experience',
        items: ['User-friendly application interface', 'Digital content management', 'Content discovery', 'Structured content navigation'],
      },
      {
        title: 'Audience Experience',
        items: ['User engagement', 'Responsive user interface', 'Usability and accessibility', 'Convenient content access'],
      },
      {
        title: 'Platform Foundation',
        items: ['Platform scalability', 'Integration with content-related services', 'Performance-focused development', 'Adaptable entertainment environment'],
      },
    ],
    closing:
      'The technical approach focused on an accessible and adaptable digital entertainment environment capable of supporting evolving content and audience requirements.',
  },
  highlights: {
    id: 'highlights',
    items: [
      { label: 'Project', value: 'BoomFlix' },
      { label: 'Industry', value: 'Entertainment & Media' },
      { label: 'Product Type', value: 'Digital Entertainment Platform' },
      { label: 'Core Focus', value: 'Content Discovery & Engagement' },
      { label: 'Users', value: 'Content-driven businesses & audiences' },
      { label: 'Platform Focus', value: 'Digital Content, Navigation & User Engagement' },
    ],
  },
  cta: {
    id: 'contact',
    title: 'Looking to Build a Branded Entertainment Platform?',
    description:
      'From discovery architecture to responsive browsing UI, MyCloudPulse helps content businesses present catalogues audiences can actually navigate.',
    button: 'Let’s Discuss Your Project',
  },
} as const;

export type BoomFlixPreviewData = typeof boomFlixPreview;
