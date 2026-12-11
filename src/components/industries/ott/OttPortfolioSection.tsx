import { IndustryPortfolioSection, type PortfolioProject } from '@/components/industries/shared/IndustryPortfolioSection';

const projects: PortfolioProject[] = [
  {
    name: 'Streamora',
    href: '/portfolio',
    content: [
      { title: 'Challenge', description: 'Viewers needed one place to browse shows, pick up where they left off, and watch on phone or TV without switching apps.' },
      { title: 'Solution', description: 'Streamora puts catalogs, continue-watching, and profiles in one journey so a title can start on mobile and finish on the big screen.' },
    ],
    cta: 'View Case Study',
    image: '/images/industries/ott/streamora.webp',
    imageAlt: 'Streamora OTT streaming platform dashboard and viewer experience',
  },
  {
    name: 'WatchNest',
    href: '/portfolio',
    content: [
      { title: 'Challenge', description: 'A regional publisher had live events and on-demand titles, but no shared library, plans, or playback quality across devices.' },
      { title: 'Solution', description: 'WatchNest connects live streams, VOD, and subscriptions so the same catalog can be scheduled, protected, and billed from one platform.' },
    ],
    cta: 'View Case Study',
    image: '/images/industries/ott/watchnest.webp',
    imageAlt: 'WatchNest video on demand and subscription streaming portal',
  },
  {
    name: 'LiveCast',
    href: '/portfolio',
    content: [
      { title: 'Challenge', description: 'Sports and event audiences expected live video, catch-up, and simple sign-in without a separate broadcast stack.' },
      { title: 'Solution', description: 'LiveCast wraps live playback, highlights, and profiles around one viewer app so events can go live and stay available after the stream ends.' },
    ],
    cta: 'View Case Study',
    image: '/images/industries/ott/livecast.webp',
    imageAlt: 'LiveCast live sports and event streaming application',
  },
];

export function OttPortfolioSection() {
  return (
    <IndustryPortfolioSection
      id="ott-work"
      theme="dating"
      title="OTT Products We Shipped"
      description="View our OTT app development portfolio to understand how we offer watching experiences that are suited to various audiences and industries."
      projects={projects}
    />
  );
}
