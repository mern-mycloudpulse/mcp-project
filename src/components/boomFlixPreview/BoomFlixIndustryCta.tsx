'use client';

import {
  CaseStudyIndustryCta,
  type CaseStudyIndustryCtaProps,
} from '@/components/portfolio/CaseStudyIndustryCta';

export function BoomFlixIndustryCta(props: Partial<CaseStudyIndustryCtaProps>) {
  return (
    <CaseStudyIndustryCta
      openContactPopup
      image="/images/portfolio/boomflix/cta.webp"
      imageAlt="BoomFlix OTT streaming platform call to action mockup"
      {...props}
    />
  );
}
