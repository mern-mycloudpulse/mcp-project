import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import type { Testimonial } from '@/data/testimonials';

export function AiTestimonialsCarousel({
  compactSpacing = false,
  hideRatingSummary = false,
  centerHeader = false,
  flatCards = false,
  lastTestimonialTitle,
  firstTestimonialTitles,
  items,
}: {
  compactSpacing?: boolean;
  hideRatingSummary?: boolean;
  centerHeader?: boolean;
  flatCards?: boolean;
  lastTestimonialTitle?: string;
  firstTestimonialTitles?: string[];
  items?: Testimonial[];
} = {}) {
  return (
    <TestimonialsCarousel
      compactSpacing={compactSpacing}
      hideRatingSummary={hideRatingSummary}
      centerHeader={centerHeader}
      flatCards={flatCards}
      lastTestimonialTitle={lastTestimonialTitle}
      firstTestimonialTitles={firstTestimonialTitles}
      items={items}
    />
  );
}
