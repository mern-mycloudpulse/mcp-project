import { notFound } from 'next/navigation';
import { CaseStudyExperiencePage } from '@/components/portfolio/CaseStudyExperiencePage';
import { getPortfolioDetail } from '@/data/portfolio/projectDetails';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';

const project = getPortfolioDetail('dating-cloud');

export const metadata = project ? pageMetadata(project.seo.title, project.seo.description, project.route) : {};

const datingCloudHeroStats = [
  { value: '18+', label: 'Adult Audience' },
  { value: 'Mutual', label: 'Like Matching' },
  { value: 'Admin', label: 'Ops Dashboard' },
];

export default function DatingCloudPage() {
  if (!project) notFound();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
            { name: project.name, path: project.route },
          ]),
          faqJsonLd(project.faqs),
        ]}
      />
      <CaseStudyExperiencePage project={project} heroStats={datingCloudHeroStats} />
    </>
  );
}
