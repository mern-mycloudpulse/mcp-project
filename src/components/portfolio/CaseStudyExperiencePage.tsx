import fs from 'fs';
import path from 'path';
import styles from '@/components/boomFlixPreview/BoomFlixPreview.module.scss';
import { LazyMount } from '@/components/LazyMount';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { CaseStudyExperience } from '@/components/portfolio/CaseStudyExperience';
import { CaseStudyFactsBar } from '@/components/portfolio/CaseStudyFactsBar';
import { CaseStudyFaq } from '@/components/portfolio/CaseStudyFaq';
import { CaseStudyFeatureSplit } from '@/components/portfolio/CaseStudyFeatureSplit';
import { CaseStudyFeatures } from '@/components/portfolio/CaseStudyFeatures';
import { CaseStudyGallery, type CaseStudyGalleryProps } from '@/components/portfolio/CaseStudyGallery';
import { CaseStudyHero } from '@/components/portfolio/CaseStudyHero';
import { CompanyBadges } from '@/components/CompanyBadges';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { CaseStudyOverview } from '@/components/portfolio/CaseStudyOverview';
import { CaseStudyPalette } from '@/components/portfolio/CaseStudyPalette';
import { portfolioHeroCompositions } from '@/data/portfolio/heroCompositions';
import { CaseStudyProcess } from '@/components/portfolio/CaseStudyProcess';
import { CaseStudyResults } from '@/components/portfolio/CaseStudyResults';
import { CaseStudyTechStack } from '@/components/portfolio/CaseStudyTechStack';
import type { ProjectCaseStudy, ProjectStep } from '@/data/portfolio/projectDetails';

const defaultCtaImage = '/images/portfolio/boomflix/cta.webp';
const defaultCtaImageAlt = 'BoomFlix OTT streaming platform call to action mockup';

const boomflixAsset = (name: string) => `/images/portfolio/boomflix/${name}`;

const boomflixSectionImages = {
  hero: boomflixAsset('hero-section.webp'),
  overview: boomflixAsset('project-summary.webp'),
  challenge: boomflixAsset('project-challenge.webp'),
  solution: boomflixAsset('project-solution.webp'),
  features: boomflixAsset('features.webp'),
  cta: boomflixAsset('cta.webp'),
};

const defaultHeroStats = [
  { value: '10M+', label: 'Stream Capacity' },
  { value: '<180ms', label: 'Start Latency' },
  { value: '99.98%', label: 'Uptime Reliability' },
];

const placeholderImage = '/images/industries/image-placeholder.svg';

const knownProductImages: Record<string, string> = {
  '1rfm': '/images/portfolio/1rfm/hero-section.webp',
  'yuva-astro': '/images/portfolio-list/astrology.webp',
};

const processIcons = [
  '/images/icons/process/dv_planing_icn.svg',
  '/images/icons/process/dv_design_icn.svg',
  '/images/icons/process/dv_development_icn.svg',
  '/images/icons/process/dv_testing_icn.svg',
  '/images/icons/process/dv_launch_icn.svg',
  '/images/icons/process/dv_maintenance_icn.svg',
];

function shotRank(fileName: string) {
  return /hero|content-discovery-desktop|content-discovery-mobile|annotated-product-visuals/i.test(fileName) ? 0 : 1;
}

/** Section / hero / CTA assets use fixed names; gallery uses annotated + mobile shots. */
function isSectionAsset(fileName: string) {
  return /^(hero-section|cta|project-summary|project-challenge|project-solution|features|what-makes)(\b|[-_.])/i.test(
    fileName,
  );
}

function isGalleryShot(fileName: string, slug: string, files: string[]) {
  if (isSectionAsset(fileName)) return false;
  const hasConventionalGallery = files.some((file) =>
    /^(annotated-product-visuals|mobile)(\b|[-_.])/i.test(file),
  );
  if (hasConventionalGallery) {
    return /^(annotated-product-visuals|mobile)(\b|[-_.])/i.test(fileName);
  }
  if (slug === 'boomflix') {
    return /streaming-interface-desktop|streaming-app-mobile/i.test(fileName);
  }
  return !/(-cta\.|-challenge\.|-solution\.|-features\.|project-summary|hero-section)/i.test(fileName);
}

function formatRank(file: string) {
  return /\.webp$/i.test(file) ? 0 : /\.png$/i.test(file) ? 1 : 2;
}

function firstMatchingAsset(slug: string, patterns: RegExp[]) {
  const directory = path.join(process.cwd(), 'public', 'images', 'portfolio', slug);
  let files: string[] = [];
  try {
    files = fs.readdirSync(directory).filter((file) => /\.(png|jpe?g|webp)$/i.test(file));
  } catch {
    return undefined;
  }

  for (const pattern of patterns) {
    const matches = files.filter((file) => pattern.test(file));
    if (!matches.length) continue;
    // Prefer WebP over PNG/JPEG when the same stem exists in multiple formats.
    matches.sort((a, b) => formatRank(a) - formatRank(b) || a.localeCompare(b));
    return `/images/portfolio/${slug}/${matches[0]}`;
  }
  return undefined;
}

/**
 * Conventional portfolio page assets (reuse for future case studies):
 * hero-section.* → hero
 * cta.* → all CTAs
 * project-summary.* → Project Summary
 * project-challenge.* → Project Challenge
 * project-solution.* → Project Solution
 * features.* → What makes {name} work
 * annotated-product-visuals-*.* → gallery web
 * mobile-*.* → gallery mobile
 */
function portfolioSectionImages(slug: string) {
  return {
    hero: firstMatchingAsset(slug, [/^hero-section\./i]),
    cta: firstMatchingAsset(slug, [/^cta\./i]),
    overview: firstMatchingAsset(slug, [/^project-summary\./i]),
    challenge: firstMatchingAsset(slug, [/^project-challenge\./i]),
    solution: firstMatchingAsset(slug, [/^project-solution\./i]),
    features: firstMatchingAsset(slug, [/^features\./i, /^what-makes/i]),
  };
}

/** Prefer webp over png/jpg when the same shot exists in multiple formats. */
function uniqueShotFiles(files: string[]) {
  const formatRank = (file: string) => (/\.webp$/i.test(file) ? 0 : /\.png$/i.test(file) ? 1 : 2);
  const byStem = new Map<string, string>();

  for (const file of files) {
    const stem = file.replace(/\.(png|jpe?g|webp)$/i, '').toLowerCase();
    const current = byStem.get(stem);
    if (!current || formatRank(file) < formatRank(current)) {
      byStem.set(stem, file);
    }
  }

  return [...byStem.values()];
}

function portfolioShots(slug: string, fallback: string) {
  const directory = path.join(process.cwd(), 'public', 'images', 'portfolio', slug);
  let files: string[] = [];
  try {
    const allFiles = fs.readdirSync(directory).filter((file) => /\.(png|jpe?g|webp)$/i.test(file));
    files = uniqueShotFiles(allFiles.filter((file) => isGalleryShot(file, slug, allFiles)));
  } catch {
    files = [];
  }

  const toSrc = (file: string) => `/images/portfolio/${slug}/${file}`;
  const ordered = [...files].sort((a, b) => shotRank(a) - shotRank(b) || a.localeCompare(b));
  const isMobileShot = (file: string) => /^mobile(\b|[-_.])/i.test(file) || /(?:^|[-_])mobile(?:[-_.]|\d|\.|$)/i.test(file);
  const annotatedWeb = ordered.filter((file) => /^annotated-product-visuals/i.test(file)).map(toSrc);
  const mobile = ordered.filter((file) => isMobileShot(file)).map(toSrc);
  const web = annotatedWeb.length
    ? annotatedWeb
    : ordered.filter((file) => !isMobileShot(file)).map(toSrc);

  if (!web.length && !mobile.length && fallback) {
    return /mobile/i.test(fallback) ? { web: [], mobile: [fallback] } : { web: [fallback], mobile: [] };
  }

  return { web, mobile };
}

function processCards(steps: ProjectStep[]) {
  return steps.map((step, index) => ({
    icon: processIcons[index % processIcons.length],
    title: step.title,
    points: [step.description],
    description: step.description,
  }));
}

export function CaseStudyExperiencePage({
  project,
  heroStats,
  concept = false,
  galleryContent,
}: {
  project: ProjectCaseStudy;
  heroStats?: { value: string; label: string }[];
  concept?: boolean;
  galleryContent?: Pick<CaseStudyGalleryProps, 'title' | 'description' | 'items'>;
}) {
  const isBoomflix = project.slug === 'boomflix';
  const conventional = portfolioSectionImages(project.slug);
  const sectionImages = isBoomflix
    ? {
        hero: conventional.hero || boomflixSectionImages.hero,
        cta: conventional.cta || boomflixSectionImages.cta,
        overview: conventional.overview || boomflixSectionImages.overview,
        challenge: conventional.challenge || boomflixSectionImages.challenge,
        solution: conventional.solution || boomflixSectionImages.solution,
        features: conventional.features || boomflixSectionImages.features,
      }
    : conventional;
  const image =
    project.image
    || sectionImages.hero
    || knownProductImages[project.slug]
    || placeholderImage;
  const imageAlt = project.imageAlt;
  const overviewImage = sectionImages.overview || image;
  const challengeImage = sectionImages.challenge || image;
  const solutionImage = sectionImages.solution || image;
  const featuresImage = sectionImages.features || image;
  const ctaImage = sectionImages.cta || image || defaultCtaImage;
  const ctaImageAlt = isBoomflix
    ? 'BoomFlix OTT streaming platform call to action mockup'
    : imageAlt || defaultCtaImageAlt;
  const shots = portfolioShots(project.slug, image);
  const gallery = [
    ...shots.web.map((src) => ({ image: src, kind: 'web' as const, imageAlt: `${project.name} web screenshot` })),
    ...shots.mobile.map((src) => ({ image: src, kind: 'mobile' as const, imageAlt: `${project.name} mobile screenshot` })),
  ];
  const stats = heroStats ?? defaultHeroStats;
  const composition = portfolioHeroCompositions[project.slug];
  const desktopImage = sectionImages.hero
    ?? (isBoomflix ? boomflixAsset('boomflix-digital-entertainment-content-discovery-desktop.webp') : undefined)
    ?? composition?.images.find((item) => item.role === 'main')?.src
    ?? image;

  return (
    <div className={styles.root}>
      <CaseStudyHero
        project={project}
        eyebrow=""
        primaryCta={{ label: project.heroCta, href: '#overview' }}
        secondaryCta={{ label: project.finalCta.button }}
        stats={stats}
        desktopImage={desktopImage}
        badges={[
          { main: project.features[0]?.title ?? project.name, sub: project.label, type: 'stream' },
          { main: project.features[1]?.title ?? project.name, sub: project.overview.facts[0]?.value ?? project.theme, type: 'soundwave' },
        ]}
      />
      <CaseStudyFactsBar project={project} />

      <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton />} minHeight={560}>
        <CaseStudyOverview
          project={project}
          eyebrow=""
          showFacts={false}
          image={overviewImage}
          imageAlt={imageAlt}
          ctaText={project.finalCta.button}
        />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <CaseStudyIndustryCta
          openContactPopup
          id="overview-cta"
          titleId="overview-cta-title"
          eyebrow="Ready to build"
          title={project.finalCta.title}
          description={project.finalCta.description}
          buttonLabel={project.finalCta.button}
          image={ctaImage}
          imageAlt={ctaImageAlt}
        />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={560}>
        <CaseStudyFeatureSplit project={project} variant="challenge" eyebrow="" image={challengeImage} imageAlt={imageAlt} />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={560}>
        <CaseStudyFeatureSplit project={project} variant="solution" eyebrow="" image={solutionImage} imageAlt={imageAlt} ctaText={project.finalCta.button} />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
        <CaseStudyProcess
          project={project}
          eyebrow=""
          title={concept ? 'How the platform concept took shape' : `How ${project.name} moved from requirements to launch`}
          description={project.contribution}
          cards={processCards(project.process)}
        />
      </LazyMount>

      {project.additionalSections?.map((section, index) => (
        <LazyMount key={section.title} rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={520}>
          <CaseStudyFeatureSplit
            id={`${project.slug}-extra-${index}`}
            variant={index % 2 === 0 ? 'challenge' : 'solution'}
            eyebrow=""
            title={section.title}
            paragraphs={section.paragraphs}
            bullets={section.bullets}
            image={image}
            imageAlt={imageAlt}
            ctaText=""
          />
        </LazyMount>
      ))}

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <CaseStudyIndustryCta
          openContactPopup
          id="process-cta"
          titleId="process-cta-title"
          eyebrow={concept ? 'Plan your platform' : 'Proven delivery'}
          title={project.finalCta.title}
          description={project.finalCta.description}
          buttonLabel={project.finalCta.button}
          image={ctaImage}
          imageAlt={ctaImageAlt}
        />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={640}>
        <CaseStudyFeatures project={project} eyebrow="" image={featuresImage} imageAlt={imageAlt} ctaText={project.finalCta.button} />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <CaseStudyExperience project={project} eyebrow="" />
      </LazyMount>

      {!concept && (
        <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={360}>
          <CaseStudyPalette project={project} />
        </LazyMount>
      )}

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="tech" />} minHeight={480}>
        <CaseStudyTechStack
          project={project}
          description={project.technology.intro}
          closing={project.technology.closing}
          groups={project.technology.groups.map((group) => ({
            label: group.title,
            items: group.items.map((name) => ({ name })),
          }))}
        />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <CaseStudyIndustryCta
          openContactPopup
          id="technology-cta"
          titleId="technology-cta-title"
          eyebrow="Ready for what's next?"
          title={project.finalCta.title}
          description={project.finalCta.description}
          buttonLabel={project.finalCta.button}
          image={ctaImage}
          imageAlt={ctaImageAlt}
        />
      </LazyMount>

      {(!concept || galleryContent) && (
        <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={720}>
          <CaseStudyGallery
            project={project}
            eyebrow=""
            items={gallery}
            description={project.description}
            {...galleryContent}
          />
        </LazyMount>
      )}

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <CaseStudyResults
          project={project}
          eyebrow=""
          title={project.results.title}
          description={project.results.paragraphs[0]}
          items={project.results.bullets}
          aside={{
            title: 'Project highlights',
            description: project.highlights.map((item) => `${item.label}: ${item.value}`).join(' '),
          }}
        />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="partners" />} minHeight={280}>
        <CompanyBadges />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={480}>
        <CaseStudyFaq
          project={project}
          eyebrow=""
          title={`Questions about ${project.name}`}
          description={project.seo.description}
        />
      </LazyMount>
    </div>
  );
}
