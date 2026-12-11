import { notFound } from 'next/navigation';
import { CaseStudyExperiencePage } from '@/components/portfolio/CaseStudyExperiencePage';
import { getPortfolioDetail } from '@/data/portfolio/projectDetails';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';

const project = getPortfolioDetail('betiyan-by-cs');

export const metadata = project ? pageMetadata(project.seo.title, project.seo.description, project.route) : {};

const betiyanHeroStats = [
  { value: 'Fashion', label: 'Product Catalog' },
  { value: 'Visual', label: 'Storefront Shopping' },
  { value: 'Cart', label: 'Online Ordering' },
];

export default function BetiyanByCsPage() {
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
      <CaseStudyExperiencePage project={project} heroStats={betiyanHeroStats} />
    </>
  );
}
