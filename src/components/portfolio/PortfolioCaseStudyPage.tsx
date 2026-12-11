'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useContactModal } from '@/components/ContactModalProvider';
import { PortfolioReveal, portfolioEase } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy, ProjectIcon } from '@/data/portfolio/projectDetails';
import {
  portfolioHeroCompositions,
  type HeroCompositionImage,
} from '@/data/portfolio/heroCompositions';
import styles from './PortfolioCaseStudyPage.module.scss';

export { portfolioHeroCompositions } from '@/data/portfolio/heroCompositions';

/** Only these device-frame PNGs exist under public/images/portfolio-device-frames. */
const PORTFOLIO_DEVICE_FRAMES = new Set([
  'boomflix',
  'circo',
  'jcchaudary',
  'tovride',
]);

function portfolioDeviceFrameSrc(slug: string) {
  return `/images/portfolio-device-frames/${slug}-mobile-frame.png`;
}

function canUsePortfolioDeviceFrame(project: ProjectCaseStudy) {
  return project.deviceFrame !== false && PORTFOLIO_DEVICE_FRAMES.has(project.slug);
}

const portfolioNav = [
  ['Overview', 'overview'],
  ['Challenge', 'challenge'],
  ['Solution', 'solution'],
  ['Features', 'features'],
  ['Experience', 'experience'],
  ['Technology', 'technology'],
  ['Process', 'process'],
  ['Impact', 'impact'],
  ['FAQ', 'faq'],
] as const;

const processIcons: ProjectIcon[] = [
  'discover',
  'brand',
  'website',
  'integration',
  'performance',
  'security',
  'scale',
];

const iconPaths: Record<ProjectIcon, ReactNode> = {
  autopay: <><path d="M5 7h11a4 4 0 0 1 4 4v1"/><path d="m17 9 3 3 3-3"/><path d="M19 17H8a4 4 0 0 1-4-4v-1"/><path d="m7 15-3-3-3 3"/></>,
  bill: <><path d="M7 3h10v18l-2-1.5L12 21l-3-1.5L7 21V3Z"/><path d="M10 8h4M10 12h4M10 16h2"/></>,
  subscription: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M8 15h3"/></>,
  mobile: <><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M10 5h4M11 18h2"/></>,
  wallet: <><path d="M4 6h14a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h10"/><path d="M15 11h6v4h-6a2 2 0 0 1 0-4Z"/></>,
  payments: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></>,
  security: <><path d="M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></>,
  accessibility: <><circle cx="12" cy="4" r="2"/><path d="M4 8h16M12 6v14M8 20l4-6 4 6"/></>,
  platform: <><path d="m12 3 8 4-8 4-8-4 8-4Z"/><path d="m4 12 8 4 8-4M4 17l8 4 8-4"/></>,
  api: <><circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 12h5a4 4 0 0 0 4-4V7M12 12h3a4 4 0 0 1 4 4v1"/></>,
  shield: <><path d="M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6l-7-3Z"/><path d="M9 12h6"/></>,
  website: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/></>,
  student: <><path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 12v4c3 2 7 2 10 0v-4M21 9v6"/></>,
  records: <><path d="M6 3h9l3 3v15H6V3Z"/><path d="M14 3v4h4M9 11h6M9 15h6"/></>,
  faculty: <><circle cx="9" cy="8" r="3"/><path d="M3 20c.8-4 2.8-6 6-6s5.2 2 6 6M16 8h5M18.5 5.5v5"/></>,
  accounting: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/></>,
  roles: <><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M2 20c.7-4 2.7-6 6-6s5.3 2 6 6M14 15c3.5-.8 6 .8 7 4"/></>,
  library: <><path d="M4 5h5v15H4zM9 5h5v15H9zM15 4l4-1 2 15-4 1-2-15Z"/></>,
  institution: <><path d="m3 10 9-6 9 6M5 10h14M6 10v8M10 10v8M14 10v8M18 10v8M3 20h18"/></>,
  discover: <><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M8 10h4M10 8v4"/></>,
  play: <><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4V8Z"/></>,
  navigation: <><path d="m4 5 16 7-7 2-2 6-7-15Z"/></>,
  content: <><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/></>,
  brand: <><path d="M4 12V6h6l8 8-6 6-8-8Z"/><circle cx="8" cy="10" r="1"/></>,
  engagement: <><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20c.8-4 2.8-6 6-6s5.2 2 6 6M15 14c3-.4 5 1.2 6 4"/></>,
  responsive: <><rect x="3" y="5" width="13" height="11" rx="2"/><rect x="17" y="8" width="4" height="10" rx="1"/><path d="M8 19h3"/></>,
  scale: <><path d="M4 14v6h6M20 10V4h-6M20 4l-7 7M4 20l7-7"/></>,
  integration: <><circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="m9 11 6-4M9 13l6 4"/></>,
  performance: <><path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 14 4-4M8 18h8"/></>,
};

function Icon({ name }: { name: ProjectIcon }) {
  return (
    <span className={styles.icon} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {iconPaths[name]}
      </svg>
    </span>
  );
}

function SectionHead({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <PortfolioReveal className={styles.sectionHead}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </PortfolioReveal>
  );
}

function ProjectVisual({ project, compact = false }: { project: ProjectCaseStudy; compact?: boolean }) {
  const visualCopy: Record<ProjectCaseStudy['theme'], { eyebrow: string; title: string; badge: string }> = {
    fintech: { eyebrow: 'Payment overview', title: 'All in one place', badge: 'Secure · Accessible · Connected' },
    education: { eyebrow: 'Institution overview', title: 'Connected university ERP', badge: 'Website · ERP · Role-based' },
    entertainment: { eyebrow: 'Content experience', title: 'Discover and engage', badge: 'Responsive · Scalable · Engaging' },
    healthcare: { eyebrow: 'Care operations', title: 'Connected digital care', badge: 'Responsive · Organized · Scalable' },
    mobility: { eyebrow: 'Mobility overview', title: 'Connected ride services', badge: 'Responsive · Unified · Scalable' },
    product: { eyebrow: 'Product overview', title: 'Built around real needs', badge: 'Flexible · Accessible · Reliable' },
  };
  const copy = visualCopy[project.theme];

  return (
    <div className={`${styles.productVisual} ${compact ? styles.productVisualCompact : ''} ${project.image ? styles.hasProjectImage : ''}`} aria-label={project.imageAlt}>
      <div className={styles.visualGlow} aria-hidden="true" />
      <div className={styles.dashboard}>
        <div className={styles.dashboardTop}>
          {project.logo ? (
            <Image src={project.logo} alt={`${project.name} logo`} width={126} height={42} unoptimized loading="lazy" decoding="async" />
          ) : (
            <strong>{project.name}</strong>
          )}
          <span />
        </div>
        <div className={styles.dashboardBody}>
          <div className={styles.dashboardNav}><i/><i/><i/><i/></div>
          <div className={styles.dashboardContent}>
            <div className={styles.dashboardCards}><i/><i/><i/></div>
            <div className={styles.dashboardChart}><span/><span/><span/><span/><span/></div>
          </div>
        </div>
      </div>
      {canUsePortfolioDeviceFrame(project) ? (
        <Image
          className={styles.phoneImage}
          src={portfolioDeviceFrameSrc(project.slug)}
          alt=""
          width={520}
          height={820}
          sizes="(max-width: 600px) 171px, (max-width: 1100px) 227px, 260px"
          unoptimized
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
      ) : null}
      {project.image ? (
        <div className={styles.projectImage}>
          <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 760px) 90vw, 46vw" unoptimized loading="lazy" decoding="async" />
        </div>
      ) : null}
      <span className={styles.visualBadge}>{copy.badge}</span>
    </div>
  );
}

const twoImageHeroCompositionSlugs = new Set([
  'supa',
  'veezpay',
  'bhagwant-university',
  'boomflix',
  'caresyspro',
  'payloop',
  'tovride',
  'jcchaudary',
  'circo',
  'fitsphere',
  'penny-pilot',
  'biftech',
  'davypay',
  'med-harmony',
  'mediora',
  'zagoduhealth',
  'allyhealth',
  'telemedicine',
  'parth-remedies',
  'flixv',
  'clip-vibe',
  'ebba-tube',
  'tanaabaana',
  'pod-loom',
  'tuneora',
  'ebook',
  'wakaride',
  'ship-nexa',
  'edu-vanta',
  'nipun-path',
  'mycoach',
  'trip-nexa',
  'stayops',
  'dineora',
  'restrova',
  'dish-nexa',
  'laundexa',
  'estate-pro',
  'erp-system',
  'loanly',
]);

const heroCompositionRoleClasses: Record<HeroCompositionImage['role'], string> = {
  main: styles.heroCompositionMain,
  secondary: styles.heroCompositionSecondary,
  primaryMobile: styles.heroCompositionPrimaryMobile,
  secondaryMobile: styles.heroCompositionSecondaryMobile,
};

function PortfolioHeroComposition({ project }: { project: ProjectCaseStudy }) {
  const composition = portfolioHeroCompositions[project.slug];
  if (!composition) return null;

  return (
    <div
      className={`${styles.heroComposition} ${twoImageHeroCompositionSlugs.has(project.slug) ? styles.heroCompositionTwoImage : ''}`}
      aria-label={composition.label}
    >
      <span className={styles.heroCompositionGlow} aria-hidden="true" />
      {composition.images.map((image, index) => (
        <Image
          key={image.src}
          className={`${styles.heroCompositionShot} ${heroCompositionRoleClasses[image.role]}`}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority={index === 0}
          unoptimized
          sizes={image.role === 'main'
            ? '(max-width: 600px) 88vw, (max-width: 860px) 560px, 44vw'
            : image.role === 'secondary'
              ? '(max-width: 600px) 62vw, (max-width: 860px) 400px, 30vw'
              : image.role === 'primaryMobile'
                ? '(max-width: 600px) 31vw, (max-width: 860px) 180px, 13vw'
                : '(max-width: 600px) 28vw, (max-width: 860px) 164px, 12vw'}
        />
      ))}
    </div>
  );
}

export function PortfolioCaseStudyPage({ project }: { project: ProjectCaseStudy }) {
  const { openPopupModal } = useContactModal();
  const reduce = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSection, setActiveSection] = useState('overview');
  const [tocPosition, setTocPosition] = useState({ atStart: true, atEnd: false, thumbWidth: 100, thumbOffset: 0 });
  const tocRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const toc = tocRef.current;
    if (!toc) return;

    let frame = 0;
    const updatePosition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = Math.max(0, toc.scrollWidth - toc.clientWidth);
        const thumbWidth = toc.scrollWidth > 0 ? Math.min(100, (toc.clientWidth / toc.scrollWidth) * 100) : 100;
        const thumbOffset = maxScroll > 0 && thumbWidth > 0
          ? (toc.scrollLeft / maxScroll) * ((100 - thumbWidth) / thumbWidth) * 100
          : 0;
        setTocPosition({
          atStart: toc.scrollLeft <= 2,
          atEnd: maxScroll <= 2 || toc.scrollLeft >= maxScroll - 2,
          thumbWidth,
          thumbOffset,
        });
      });
    };

    updatePosition();
    toc.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);
    return () => {
      cancelAnimationFrame(frame);
      toc.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  useEffect(() => {
    const sections = portfolioNav
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;

    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const stickyBoundary = 164;
        const current = sections.reduce(
          (active, section) => section.getBoundingClientRect().top <= stickyBoundary ? section : active,
          sections[0],
        );
        setActiveSection(current.id);
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const toc = tocRef.current;
    const activeLink = toc?.querySelector<HTMLAnchorElement>(`a[href="#${activeSection}"]`);
    if (!toc || !activeLink) return;

    const linkStart = activeLink.offsetLeft;
    const linkEnd = linkStart + activeLink.offsetWidth;
    if (linkStart < toc.scrollLeft || linkEnd > toc.scrollLeft + toc.clientWidth) {
      toc.scrollTo({
        left: Math.max(0, linkStart - (toc.clientWidth - activeLink.offsetWidth) / 2),
        behavior: reduce ? 'auto' : 'smooth',
      });
    }
  }, [activeSection, reduce]);

  const scrollToc = (direction: -1 | 1) => {
    const toc = tocRef.current;
    if (!toc) return;
    toc.scrollBy({
      left: direction * Math.max(280, toc.clientWidth * .72),
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <div className={`${styles.page} ${styles[project.theme]}`} data-no-scroll-reveal>
      <section className={styles.hero} aria-labelledby={`${project.slug}-title`}>
        <div className={styles.heroGridBg} aria-hidden="true" />
        <div className={`wrap ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <motion.nav className={styles.breadcrumb} aria-label="Breadcrumb" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Link href="/portfolio">Portfolio</Link><span>/</span><span>{project.name}</span>
            </motion.nav>
            <motion.p className={styles.eyebrow} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .05, duration: .55, ease: portfolioEase }}>{project.label}</motion.p>
            <motion.h1 id={`${project.slug}-title`} initial={reduce ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1, duration: .7, ease: portfolioEase }}>
              {project.headline}
            </motion.h1>
            <motion.p className={styles.heroLead} initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .17, duration: .65, ease: portfolioEase }}>{project.description}</motion.p>
            <motion.p className={styles.heroContribution} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .24, duration: .6 }}>{project.contribution}</motion.p>
            <motion.div className={styles.heroActions} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3, duration: .6, ease: portfolioEase }}>
              <a className="btn" href="#overview">{project.heroCta} <span aria-hidden="true">↓</span></a>
              <button type="button" className={styles.secondaryButton} onClick={openPopupModal}>{project.secondaryCta ?? 'Start a similar project'}</button>
            </motion.div>
          </div>
          <motion.div
            className={styles.heroVisual}
            initial={reduce ? false : { x: 24, scale: .98 }}
            animate={{ x: 0, scale: 1 }}
            transition={{ delay: .08, duration: .7, ease: portfolioEase }}
          >
            {portfolioHeroCompositions[project.slug] ? (
              <PortfolioHeroComposition project={project} />
            ) : canUsePortfolioDeviceFrame(project) ? (
              <Image
                className={styles.heroDeviceImage}
                src={portfolioDeviceFrameSrc(project.slug)}
                alt={`${project.name} mobile product interface`}
                width={520}
                height={820}
                priority
                fetchPriority="high"
                unoptimized
                decoding="async"
                sizes="(max-width: 600px) 300px, (max-width: 860px) 360px, 400px"
              />
            ) : (
              <ProjectVisual project={project} />
            )}
          </motion.div>
        </div>
      </section>

      <div className={styles.toc}>
        <div className={`wrap ${styles.tocBar}`}>
          <button
            type="button"
            className={styles.tocArrow}
            aria-label="Previous sections"
            disabled={tocPosition.atStart}
            onClick={() => scrollToc(-1)}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
          </button>
          <div className={`${styles.tocScroller} ${tocPosition.atStart ? styles.isStart : ''} ${tocPosition.atEnd ? styles.isEnd : ''}`}>
            <nav ref={tocRef} className={styles.tocLinks} aria-label="On this page">
              {portfolioNav.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={activeSection === id ? styles.isActive : undefined}
                  aria-current={activeSection === id ? 'location' : undefined}
                  onClick={() => setActiveSection(id)}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <button
            type="button"
            className={styles.tocArrow}
            aria-label="Next sections"
            disabled={tocPosition.atEnd}
            onClick={() => scrollToc(1)}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
          </button>
        </div>
        <div className={`wrap ${styles.tocMeter}`} aria-hidden="true">
          <i style={{ width: `${tocPosition.thumbWidth}%`, transform: `translateX(${tocPosition.thumbOffset}%)` }} />
        </div>
      </div>

      <section className={`${styles.section} ${styles.overviewSection}`} id="overview" aria-labelledby={`${project.slug}-overview`}>
        <div className={`wrap ${styles.overviewGrid}`}>
          <PortfolioReveal className={styles.overviewCopy}>
            <span className={styles.kicker}>Project overview</span>
            <h2 id={`${project.slug}-overview`}>{project.overview.title}</h2>
            {project.overview.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </PortfolioReveal>
          <PortfolioReveal className={styles.factPanel} delay={.08}>
            <dl>{project.overview.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
          </PortfolioReveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.soft}`} id="challenge" aria-labelledby={`${project.slug}-challenge`}>
        <div className="wrap">
          <SectionHead eyebrow="The challenge" title={project.challenge.title} />
          <div className={styles.challengeGrid}>
            <PortfolioReveal className={styles.prose}>
              {project.challenge.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </PortfolioReveal>
            <div className={styles.requirements}>
              {project.challenge.bullets.map((item, index) => (
                <PortfolioReveal key={item} delay={(index % 4) * .05} y={16}><div><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div></PortfolioReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="solution" aria-labelledby={`${project.slug}-solution`}>
        <div className={`wrap ${styles.solutionGrid}`}>
          <PortfolioReveal className={styles.solutionVisual}><ProjectVisual project={project} compact /></PortfolioReveal>
          <PortfolioReveal className={styles.solutionCopy} delay={.08}>
            <span className={styles.kicker}>Our solution</span>
            <h2 id={`${project.slug}-solution`}>{project.solution.title}</h2>
            {project.solution.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <ul className={styles.checkList}>{project.solution.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
          </PortfolioReveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.soft}`} id="features" aria-labelledby={`${project.slug}-features`}>
        <div className="wrap">
          <SectionHead eyebrow="Key features" title={`What makes ${project.name} work`} description="Purpose-built capabilities organized around the project's documented user and business needs." />
          <div className={styles.featureGrid}>
            {project.features.map((feature, index) => (
              <PortfolioReveal key={feature.title} delay={(index % 4) * .055} y={18}>
                <article><Icon name={feature.icon}/><h3>{feature.title}</h3><p>{feature.description}</p></article>
              </PortfolioReveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.experience} id="experience" aria-labelledby={`${project.slug}-experience`}>
        <div className={`wrap ${styles.experienceGrid}`}>
          <PortfolioReveal className={styles.experienceCopy}>
            <span className={styles.kicker}>User experience & design</span>
            <h2 id={`${project.slug}-experience`}>{project.experience.title}</h2>
            <h3>{project.experience.subtitle}</h3>
            {project.experience.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </PortfolioReveal>
          <PortfolioReveal className={styles.journeyPanel} delay={.08}>
            <span className={styles.kicker}>Simplified user journey</span>
            <ol>{project.journey.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol>
          </PortfolioReveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.technology}`} id="technology" aria-labelledby={`${project.slug}-technology`}>
        <div className="wrap">
          <SectionHead eyebrow="Technology & development focus" title="A reliable foundation without fabricated technology claims" description={project.technology.intro} />
          <div className={styles.techGrid}>{project.technology.groups.map((group, index) => (
            <PortfolioReveal key={group.title} delay={index * .07}>
              <article><Icon name={group.icon}/><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>
            </PortfolioReveal>
          ))}</div>
          <PortfolioReveal className={styles.techClosing}><p>{project.technology.closing}</p></PortfolioReveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.processSection}`} id="process" aria-labelledby={`${project.slug}-process`}>
        <div className="wrap">
          <SectionHead eyebrow="Development process" title={`How ${project.name} moved from requirements to launch`} />
          <ol className={styles.processGrid}>{project.process.map((step, index) => (
            <PortfolioReveal key={step.title} delay={(index % 4) * .055} y={16}>
              <li>
                <span className={styles.processNumber}>{String(index + 1).padStart(2, '0')}</span>
                <Icon name={processIcons[index % processIcons.length]} />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            </PortfolioReveal>
          ))}</ol>
        </div>
      </section>

      {project.additionalSections?.map((section, index) => (
        <section
          className={`${styles.section} ${index % 2 === 0 ? '' : styles.soft}`}
          key={section.title}
          aria-labelledby={`${project.slug}-additional-${index}`}
        >
          <div className={`wrap ${styles.solutionGrid}`}>
            <PortfolioReveal className={styles.solutionCopy}>
              <span className={styles.kicker}>{section.eyebrow}</span>
              <h2 id={`${project.slug}-additional-${index}`}>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </PortfolioReveal>
            <PortfolioReveal className={styles.solutionVisual} delay={.08}>
              <ul className={styles.checkList}>
                {section.bullets.map((item) => <li key={item}><span>✓</span>{item}</li>)}
              </ul>
            </PortfolioReveal>
          </div>
        </section>
      ))}

      <section className={styles.section} id="impact" aria-labelledby={`${project.slug}-impact`}>
        <div className="wrap">
          <SectionHead eyebrow="Results & business impact" title={project.results.title} />
          <div className={styles.impactGrid}>
            <PortfolioReveal className={styles.prose}>{project.results.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</PortfolioReveal>
            <div className={styles.impactList}>{project.results.bullets.map((item, index) => <PortfolioReveal key={item} delay={(index % 4) * .05}><div><span>✓</span>{item}</div></PortfolioReveal>)}</div>
          </div>
          <PortfolioReveal className={styles.highlights}>
            {project.highlights.map((item) => <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong></div>)}
          </PortfolioReveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.faqSection}`} id="faq" aria-labelledby={`${project.slug}-faq`}>
        <div className={`wrap ${styles.faqLayout}`}>
          <SectionHead eyebrow="FAQ" title={`Questions about ${project.name}`} />
          <div className={styles.faqList}>{project.faqs.map((item, index) => {
            const open = openFaq === index;
            return <PortfolioReveal key={item.q} y={12}><div className={`${styles.faqItem} ${open ? styles.open : ''}`}>
              <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : index)}><span>{item.q}</span><b aria-hidden="true">+</b></button>
              <AnimatePresence initial={false}>{open ? <motion.div initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .28, ease: portfolioEase }}><p>{item.a}</p></motion.div> : null}</AnimatePresence>
            </div></PortfolioReveal>;
          })}</div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby={`${project.slug}-cta`}>
        <div className={`wrap ${styles.ctaInner}`}>
          <PortfolioReveal>
            <span>Let&apos;s build your digital solution</span>
            <h2 id={`${project.slug}-cta`}>{project.finalCta.title}</h2>
            <p>{project.finalCta.description}</p>
            <button type="button" className="btn" onClick={openPopupModal}>{project.finalCta.button} <CtaArrowIcon /></button>
          </PortfolioReveal>
        </div>
      </section>
    </div>
  );
}
