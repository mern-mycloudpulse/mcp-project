import type { ReactNode } from 'react';
import { ServiceHero, type ServiceHeroCta } from '@/components/ServiceHero';

type AboutPageHeroProps = {
  headingId: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  primaryCta: ServiceHeroCta;
  children?: ReactNode;
};

export function AboutPageHero({ image, ...props }: AboutPageHeroProps) {
  return (
    <ServiceHero
      {...props}
      className="ab-svc-hero"
      backgroundImage={image}
      backgroundPosition="68% center"
      contentWidth="720px"
      overlayGradient="linear-gradient(90deg, #071426 0%, rgba(8, 22, 43, 0.92) 34%, rgba(8, 22, 43, 0.42) 58%, rgba(8, 22, 43, 0.18) 100%)"
    />
  );
}
