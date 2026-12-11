import { placeholderIndustryPortfolios } from '@/data/industries/placeholderIndustryPortfolios';
import { portfolioCatalog } from '@/data/portfolio/portfolioHome';
import { IndustryPortfolioSection } from './IndustryPortfolioSection';

const industryGroups: Record<string, string> = {
  'wearable-devices-app-development': 'lifestyle',
  'fitness-app-development-services': 'lifestyle',
  'on-demand-app-development': 'mobility',
  'construction-software-development-services': 'enterprise',
  'political-app-development': 'enterprise',
  'emobility-technology-solutions': 'mobility',
  'logistics-software-development-services': 'mobility',
  'agriculture-software-development-services': 'enterprise',
  'automotive-software-development-services': 'mobility',
  finance: 'fintech',
  'entertainment-app-development': 'entertainment',
  'education-app-development': 'education',
  'event-app-development': 'entertainment',
  'manufacturing-it-services': 'enterprise',
  energy: 'enterprise',
};

export function RelatedIndustryPortfolioSection({ slug }: { slug: string }) {
  const placeholder = placeholderIndustryPortfolios[slug];
  if (placeholder) {
    return (
      <IndustryPortfolioSection
        id={`${slug}-work`}
        theme="dating"
        title={placeholder.title}
        description={placeholder.description}
        projects={placeholder.projects}
      />
    );
  }

  const group = portfolioCatalog.find((item) => item.id === industryGroups[slug]);
  if (!group) return null;

  return (
    <IndustryPortfolioSection
      id={`${slug}-work`}
      theme="dating"
      title="Explore Our Portfolio"
      description={`Discover selected ${group.title.toLowerCase()} projects from our portfolio and explore the digital experiences behind them.`}
      projects={group.projects.filter((project) => project.href).slice(0, 3).map((project) => ({
        name: project.name,
        href: project.href!,
        content: [
          { title: 'Overview', description: project.description },
          { title: 'Explore the Project', description: 'See the product features, user journeys, and approach in the full case study.' },
        ],
        cta: 'View Case Study',
      }))}
    />
  );
}
