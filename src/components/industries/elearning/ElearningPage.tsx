import { CaseStudyExperiencePage } from '@/components/portfolio/CaseStudyExperiencePage';
import { elearningGallery, elearningPage } from '@/data/industries/elearning';

const heroStats = [
  { value: '3', label: 'User roles' },
  { value: '2', label: 'Learning modes' },
];

export function ElearningPage() {
  return (
    <CaseStudyExperiencePage
      project={elearningPage}
      heroStats={heroStats}
      concept
      galleryContent={elearningGallery}
    />
  );
}
