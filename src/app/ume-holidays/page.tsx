import { notFound } from 'next/navigation';
import { CaseStudyExperiencePage } from '@/components/portfolio/CaseStudyExperiencePage';
import { getPortfolioDetail } from '@/data/portfolio/projectDetails';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';

const project = getPortfolioDetail('ume-holidays');

export const metadata = project ? pageMetadata(project.seo.title, project.seo.description, project.route) : {};

const umeHolidaysHeroStats = [
  { value: 'Rajasthan', label: 'Inbound DMC Focus' },
  { value: 'Tours', label: 'Packages & Offers' },
  { value: 'Admin', label: 'Bookings & Content' },
];

export default function UmeHolidaysPage() {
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
      <CaseStudyExperiencePage project={project} heroStats={umeHolidaysHeroStats} />
    </>
  );
}
