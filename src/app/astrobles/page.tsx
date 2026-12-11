import { notFound } from 'next/navigation';
import { CaseStudyExperiencePage } from '@/components/portfolio/CaseStudyExperiencePage';
import { getPortfolioDetail } from '@/data/portfolio/projectDetails';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';

const project = getPortfolioDetail('astrobles');

export const metadata = project ? pageMetadata(project.seo.title, project.seo.description, project.route) : {};

const astroblesHeroStats = [
  { value: 'Chat', label: 'Astrologer Consults' },
  { value: 'Kundali', label: 'Birth Chart Tools' },
  { value: 'Puja', label: 'Spiritual Services' },
];

export default function AstroblesPage() {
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
      <CaseStudyExperiencePage project={project} heroStats={astroblesHeroStats} />
    </>
  );
}
