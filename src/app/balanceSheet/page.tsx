import { notFound } from 'next/navigation';
import { CaseStudyExperiencePage } from '@/components/portfolio/CaseStudyExperiencePage';
import { getPortfolioDetail } from '@/data/portfolio/projectDetails';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';

const project = getPortfolioDetail('balance-sheet-online');

export const metadata = project ? pageMetadata(project.seo.title, project.seo.description, project.route) : {};

const balanceSheetHeroStats = [
  { value: '3', label: 'User Roles' },
  { value: '11-12', label: 'Commerce Focus' },
  { value: 'LMS', label: 'Learning Platform' },
];

export default function BalanceSheetPage() {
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
      <CaseStudyExperiencePage project={project} heroStats={balanceSheetHeroStats} />
    </>
  );
}
