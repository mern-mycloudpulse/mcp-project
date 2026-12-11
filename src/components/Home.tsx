'use client';

import dynamic from 'next/dynamic';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { EmployeesSpeak } from '@/components/EmployeesSpeak';
import { HeroSlider } from '@/components/HeroSlider';
import { LazyMount } from '@/components/LazyMount';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { dynamicImport } from '@/lib/dynamicImport';
import '@/styles/home.scss';

const Transform = dynamic(
  () => dynamicImport(() => import('@/components/Transform').then((m) => ({ default: m.Transform }))),
  { loading: () => <SectionSkeleton />, ssr: false },
);

const VideoSlider = dynamic(
  () => dynamicImport(() => import('@/components/VideoSlider').then((m) => ({ default: m.VideoSlider }))),
  { loading: () => <SectionSkeleton />, ssr: false },
);

const AIShowcaseSection = dynamic(
  () =>
    dynamicImport(() =>
      import('@/components/AIShowcaseSection').then((m) => ({ default: m.AIShowcaseSection })),
    ),
  { loading: () => <SectionSkeleton variant="grid" />, ssr: false },
);

const IndustriesServe = dynamic(
  () =>
    dynamicImport(() =>
      import('@/components/IndustriesServe').then((m) => ({ default: m.IndustriesServe })),
    ),
  { loading: () => <SectionSkeleton variant="grid" />, ssr: false },
);

const LifeAt = dynamic(
  () => dynamicImport(() => import('@/components/LifeAt').then((m) => ({ default: m.LifeAt }))),
  { loading: () => <SectionSkeleton />, ssr: false },
);

const WhyHire = dynamic(
  () => dynamicImport(() => import('@/components/WhyHire').then((m) => ({ default: m.WhyHire }))),
  { loading: () => <SectionSkeleton variant="grid" />, ssr: false },
);

const OurPartners = dynamic(
  () =>
    dynamicImport(() => import('@/components/OurPartners').then((m) => ({ default: m.OurPartners }))),
  { loading: () => <SectionSkeleton variant="partners" />, ssr: false },
);

const HireDevelopers = dynamic(
  () =>
    dynamicImport(() =>
      import('@/components/HireDevelopers').then((m) => ({ default: m.HireDevelopers })),
    ),
  { loading: () => <SectionSkeleton variant="tech" />, ssr: false },
);

const ExcellenceRecognition = dynamic(
  () =>
    dynamicImport(() =>
      import('@/components/ExcellenceRecognition').then((m) => ({ default: m.ExcellenceRecognition })),
    ),
  { loading: () => <SectionSkeleton variant="partners" />, ssr: false },
);

const EngagementModels = dynamic(
  () =>
    dynamicImport(() =>
      import('@/components/EngagementModels').then((m) => ({ default: m.EngagementModels })),
    ),
  { loading: () => <SectionSkeleton variant="grid" />, ssr: false },
);

const ClientWords = dynamic(
  () =>
    dynamicImport(() => import('@/components/ClientWords').then((m) => ({ default: m.ClientWords }))),
  { loading: () => <SectionSkeleton />, ssr: false },
);

export function Home() {
  return (
    <>
      <HeroSlider />

      <ClientLogosMarquee entranceDelay={0} eagerCount={3} />

      <LazyMount rootMargin="160px 0px" fallback={<SectionSkeleton />} minHeight={480}>
        <Transform />
      </LazyMount>

      <LazyMount rootMargin="140px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={760}>
        <AIShowcaseSection />
      </LazyMount>

      <LazyMount rootMargin="140px 0px" fallback={<SectionSkeleton />} minHeight={720}>
        <VideoSlider />
      </LazyMount>

      <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={520}>
        <IndustriesServe />
      </LazyMount>

      <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton />} minHeight={480}>
        <LifeAt />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={720}>
        <WhyHire />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="partners" />} minHeight={280}>
        <OurPartners />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="tech" />} minHeight={520}>
        <HireDevelopers />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="partners" />} minHeight={560}>
        <ExcellenceRecognition />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
        <EngagementModels />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <EmployeesSpeak />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <ClientWords />
      </LazyMount>
    </>
  );
}
