import { CaseStudyExperiencePage } from '@/components/portfolio/CaseStudyExperiencePage';
import { videoConferencingConcept as project } from '@/data/portfolio/videoConferencingConcept';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';

export const metadata = pageMetadata(project.seo.title, project.seo.description, project.route);

export default function VideoConferencingPage() {
  return (
    <>
      <JsonLd data={[
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: project.name, path: project.route },
        ]),
        faqJsonLd(project.faqs),
      ]} />
      <CaseStudyExperiencePage project={project} />
    </>
  );
}
