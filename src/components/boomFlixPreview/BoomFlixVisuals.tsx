import { CaseStudyGallery } from '@/components/portfolio/CaseStudyGallery';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixVisuals() {
  const { visuals } = boomFlixPreview;

  // 4 image slots mapped to the Bento Grid:
  // Slot 1 (Tall Left): Mobile screen
  // Slot 2 (Wide Top Right): Web Home UI
  // Slot 3 (Bottom Mid): Catalogue UI
  // Slot 4 (Bottom Right): About / Tour UI
  const galleryImages = [
    '/images/portfolio/boomflix/mobile-1.webp',
    visuals.items[0].image,
    visuals.items[1].image,
    visuals.items[2].image,
  ];

  return (
    <CaseStudyGallery
      id={visuals.id}
      title={visuals.title}
      description={visuals.description}
      items={galleryImages}
    />
  );
}
