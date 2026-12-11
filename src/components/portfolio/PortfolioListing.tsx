'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useContactModal } from '@/components/ContactModalProvider';
import { AiDevelopmentServicesSection } from '@/components/AiDevelopmentServicesSection';
import { LazyMount } from '@/components/LazyMount';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { PortfolioReveal, portfolioEase } from '@/components/portfolio/PortfolioReveal';
import {
  featuredProjects,
  portfolioCatalog,
  portfolioFinalCta,
  portfolioHero,
  portfolioIndustries,
  portfolioRepresents,
  portfolioWhy,
  type PortfolioHomeProject,
} from '@/data/portfolio/portfolioHome';
import styles from './PortfolioLanding.module.scss';

type PortfolioCardMedia = {
  image: string;
  logo?: string;
  imageAlt: string;
  accent: 'blue' | 'violet' | 'rose' | 'green' | 'amber' | 'cyan';
  fit?: 'cover' | 'contain';
};

const projectMedia: Record<string, PortfolioCardMedia> = {
  veezpay: { image: '/images/portfolio-list/veezpay.webp', logo: '/images/clients-logos/veezpay-logo.svg', imageAlt: 'Veezpay mobile payment product interface', accent: 'blue', fit: 'cover' },
  bhagwant: { image: '/images/portfolio-list/bhagwant.webp', logo: '/images/portfolio-logos/bhagwant-university-logo.webp', imageAlt: 'Bhagwant University digital platform interface', accent: 'amber', fit: 'cover' },
  boomflix: { image: '/images/portfolio-list/boomflix.webp', logo: '/images/portfolio-logos/boomflix-logo.webp', imageAlt: 'Boomflix entertainment application screens', accent: 'rose', fit: 'cover' },
  caresyspro: { image: '/images/portfolio-list/caresyspro.webp', logo: '/images/clients-logos/caresys-logo.webp', imageAlt: 'CareSysPro healthcare product interface', accent: 'cyan', fit: 'cover' },
  payloop: { image: '/images/portfolio-list/payloop.webp', logo: '/images/portfolio-logos/payloop-logo.webp', imageAlt: 'Payloop financial product interface', accent: 'blue', fit: 'cover' },
  tovride: { image: '/images/portfolio-list/tovride.webp', logo: '/images/portfolio-logos/tovride-logo.webp', imageAlt: 'TovRide mobility application screens', accent: 'blue', fit: 'cover' },
  supa: { image: '/images/portfolio-list/supa.webp', imageAlt: 'Supa taxi, courier and cargo product interface', accent: 'violet', fit: 'contain' },
  jcchaudary: { image: '/images/portfolio-list/jcchaudary.webp', logo: '/images/portfolio-logos/jcchaudhary-logo.webp', imageAlt: 'JCChaudary digital product screens', accent: 'violet', fit: 'cover' },
  circo: { image: '/images/portfolio-list/circo.webp', logo: '/images/portfolio-logos/circo-logo.webp', imageAlt: 'Circo social platform screens', accent: 'violet', fit: 'cover' },
  erpsystem: { image: '/images/portfolio-list/erp.webp', imageAlt: 'ERP business operations dashboard and connected systems', accent: 'blue', fit: 'cover' },
  lonaly: { image: '/images/portfolio-list/lonaly.webp', imageAlt: 'Lonaly digital lending and finance experience', accent: 'blue', fit: 'cover' },
  fitsphere: { image: '/images/portfolio-list/fitsphere.webp', imageAlt: 'FitSphere connected fitness and wellness experience', accent: 'cyan', fit: 'cover' },
  pennypilot: { image: '/images/portfolio-list/pennypilot.webp', imageAlt: 'PennyPilot personal finance management experience', accent: 'blue', fit: 'cover' },
  biftech: { image: '/images/portfolio-list/biftech.webp', imageAlt: 'Biftech artificial intelligence knowledge mapping experience', accent: 'violet', fit: 'cover' },
  davypay: { image: '/images/portfolio-list/davypay.webp', imageAlt: 'DavyPay digital wallet and payment experience', accent: 'blue', fit: 'cover' },
  qpay: { image: '/images/portfolio-list/qpay.webp', logo: '/images/clients-logos/qpay-logo.webp', imageAlt: 'QPay digital wallet and payments experience', accent: 'green', fit: 'cover' },
  ewallet: { image: '/images/portfolio-list/e-wallet-mobile-mockup.webp', imageAlt: 'eWallet digital payments and wallet experience', accent: 'blue', fit: 'cover' },
  sportsprediction: { image: '/images/portfolio-list/sports-prediction-mobile-mockup.webp', imageAlt: 'Sports prediction platform experience', accent: 'violet', fit: 'cover' },
  mediaentertainment: { image: '/images/portfolio-list/media-entertainment-mobile-mockup.webp', imageAlt: 'Media and entertainment streaming platform experience', accent: 'rose', fit: 'cover' },
  bigbasket: { image: '/images/portfolio-list/big-basket-mobile-mockup.webp', imageAlt: 'BigBasket-style grocery delivery app experience', accent: 'green', fit: 'cover' },
  shortvideo: { image: '/images/portfolio/short-video-app-development/hero-section.webp', imageAlt: 'Short video app development platform experience', accent: 'rose', fit: 'cover' },
  vartiq: { image: '/images/industries/image-placeholder.svg', imageAlt: 'Vartiq omnichannel customer support platform placeholder', accent: 'cyan', fit: 'contain' },
  mediconnect: { image: '/images/portfolio-list/mediconnect.webp', imageAlt: 'MediConnect connected healthcare experience', accent: 'cyan', fit: 'cover' },
  medharmony: { image: '/images/portfolio-list/medharmony.webp', logo: '/images/portfolio-logos/medharmony-logo.webp', imageAlt: 'MedHarmony connected healthcare software experience', accent: 'cyan', fit: 'cover' },
  mediora: { image: '/images/portfolio-list/mediora.webp', imageAlt: 'Mediora digital medical consultation experience', accent: 'cyan', fit: 'cover' },
  zagoduhealth: { image: '/images/portfolio-list/zagoduhealth.webp', imageAlt: 'Zagoduhealth modern healthcare platform experience', accent: 'cyan', fit: 'cover' },
  allyhealth: { image: '/images/portfolio-list/allyhealth.webp', logo: '/images/portfolio-logos/allyhealth-logo.webp', imageAlt: 'Allyhealth connected digital healthcare experience', accent: 'cyan', fit: 'cover' },
  telemedicine: { image: '/images/portfolio-list/telemedicine.webp', imageAlt: 'Telemedicine digital care platform experience', accent: 'cyan', fit: 'cover' },
  parthremedies: { image: '/images/portfolio-list/parth-remedies.webp', logo: '/images/portfolio-logos/parthremedies-logo.webp', imageAlt: 'Parth Remedies healthcare commerce screens', accent: 'green', fit: 'cover' },
  flixv: { image: '/images/portfolio-list/flixv.webp', imageAlt: 'FlixV streaming and entertainment experience', accent: 'rose', fit: 'cover' },
  clipvibe: { image: '/images/portfolio-list/clipvibe.webp', imageAlt: 'ClipVibe short-form video experience', accent: 'rose', fit: 'cover' },
  ebbatube: { image: '/images/portfolio-list/ebbatube.webp', imageAlt: 'EbbaTube video content platform experience', accent: 'rose', fit: 'cover' },
  tanaabaana: { image: '/images/portfolio-list/tanaabaana.webp', logo: '/images/portfolio-logos/tanaabaana-logo.webp', imageAlt: 'Tanaabaana digital product interface', accent: 'rose', fit: 'cover' },
  podloom: { image: '/images/portfolio-list/podloom.webp', imageAlt: 'PodLoom podcast discovery and listening experience', accent: 'rose', fit: 'cover' },
  tuneora: { image: '/images/portfolio-list/tuneora.webp', imageAlt: 'Tuneora music and audio content experience', accent: 'rose', fit: 'cover' },
  ebook: { image: '/images/portfolio-list/ebook.webp', imageAlt: 'eBook digital reading and content experience', accent: 'amber', fit: 'cover' },
  porter: { image: '/images/portfolio-list/porter.webp', imageAlt: 'Porter digital transport and logistics experience', accent: 'blue', fit: 'cover' },
  wakaride: { image: '/images/portfolio-list/wakaride.webp', imageAlt: 'WakaRide digital ride and mobility experience', accent: 'blue', fit: 'cover' },
  shipnexa: { image: '/images/portfolio-list/shipnexa.webp', imageAlt: 'ShipNexa shipping and logistics management experience', accent: 'blue', fit: 'cover' },
  eduvanta: { image: '/images/portfolio-list/eduvanta.webp', imageAlt: 'EduVanta digital education experience', accent: 'amber', fit: 'cover' },
  elearningsolutions: { image: '/images/services/elearning-solutions/hero.webp', imageAlt: 'Illustration of an online learning experience', accent: 'amber', fit: 'cover' },
  balancesheetonline: { image: '/images/portfolio-list/balancesheet.webp', imageAlt: 'Balance Sheet Online LMS and e-learning experience', accent: 'amber', fit: 'contain' },
  nipunpath: { image: '/images/portfolio-list/nipunpath.webp', imageAlt: 'NipunPath skill-based digital learning experience', accent: 'amber', fit: 'cover' },
  mycoach: { image: '/images/portfolio-list/mycoach.webp', imageAlt: 'MyCoach guided learning and personal development experience', accent: 'amber', fit: 'cover' },
  tripnexa: { image: '/images/portfolio-list/tripnexa.webp', imageAlt: 'TripNexa digital travel experience', accent: 'blue', fit: 'cover' },
  umeholidays: { image: '/images/portfolio-list/ume-holidays.webp', imageAlt: 'UME Holidays Explore Rajasthan travel experience', accent: 'amber', fit: 'cover' },
  stayops: { image: '/images/portfolio-list/stayops.webp', imageAlt: 'StayOps hospitality operations platform experience', accent: 'blue', fit: 'cover' },
  dineora: { image: '/images/portfolio-list/dineora.webp', imageAlt: 'Dineora food discovery and dining experience', accent: 'amber', fit: 'cover' },
  restrova: { image: '/images/portfolio-list/restrova.webp', imageAlt: 'Restrova restaurant management experience', accent: 'amber', fit: 'cover' },
  dishnexa: { image: '/images/portfolio-list/dishnexa.webp', imageAlt: 'DishNexa digital food ordering experience', accent: 'amber', fit: 'cover' },
  laundexa: { image: '/images/portfolio-list/laundexa.webp', imageAlt: 'Laundexa on-demand laundry service experience', accent: 'cyan', fit: 'cover' },
  fixdost: { image: '/images/portfolio-list/fixdost.webp', imageAlt: 'FixDost on-demand multi-service platform', accent: 'cyan', fit: 'cover' },
  estatepro: { image: '/images/portfolio-list/estatepro.webp', imageAlt: 'EstatePro digital property management experience', accent: 'blue', fit: 'cover' },
  servnexa: { image: '/images/portfolio-list/servnexa.webp', imageAlt: 'ServNexa business service management experience', accent: 'blue', fit: 'cover' },
  connectly: { image: '/images/portfolio-list/connectly.webp', imageAlt: 'Connectly social connection platform experience', accent: 'violet', fit: 'cover' },
  jyotiraai: { image: '/images/portfolio-list/jyotira-ai.webp', imageAlt: 'Jyotira AI intelligent astrology experience', accent: 'violet', fit: 'cover' },
  aimora: { image: '/images/portfolio-list/aimora.webp', imageAlt: 'Aimora intelligent goal planning experience', accent: 'violet', fit: 'cover' },
  astrology: { image: '/images/portfolio-list/astrology.webp', imageAlt: 'Personalized digital astrology experience', accent: 'violet', fit: 'cover' },
  habitora: { image: '/images/portfolio-list/habitora.webp', imageAlt: 'Habitora habit and personal wellness experience', accent: 'cyan', fit: 'cover' },
  yuvaastro: { image: '/images/portfolio-list/astrology.webp', imageAlt: 'Yuva Astro digital product screens', accent: 'violet', fit: 'cover' },
  astrobles: { image: '/images/portfolio-list/astrology.webp', imageAlt: 'Astrobles astrology and spiritual services experience', accent: 'violet', fit: 'cover' },
  datingcloud: { image: '/images/portfolio-list/dating-cloud.webp', imageAlt: 'Dating Cloud welcome and Discover profile experience', accent: 'rose', fit: 'cover' },
  datingapp: { image: '/images/portfolio-list/dating-cloud.webp', imageAlt: 'Modern digital dating and social experience', accent: 'rose', fit: 'cover' },
  premsethu: { image: '/images/portfolio-list/prem-sethu.webp', imageAlt: 'Prem Sethu dating platform showing profiles and a mutual match', accent: 'rose', fit: 'cover' },
  weedo: { image: '/images/portfolio-list/weedo.webp', imageAlt: 'Weedo connected community platform experience', accent: 'green', fit: 'cover' },
  fantasyhangama: { image: '/images/portfolio-list/fantasy-hangama.webp', imageAlt: 'Fantasy Hangama interactive gaming experience', accent: 'violet', fit: 'cover' },
  legazin: { image: '/images/portfolio-list/le-gazin.webp', imageAlt: 'Le Gazin digital food delivery experience', accent: 'amber', fit: 'cover' },
  betiyanbycs: { image: '/images/portfolio-list/betiyan-by-cs.webp', imageAlt: 'Betiyan by CS branded digital retail experience', accent: 'rose', fit: 'cover' },
  '1rfm': { image: '/images/portfolio-list/1rfm.webp', imageAlt: '1RFM digital product interface', accent: 'cyan', fit: 'cover' },
};

const industryImages: Record<string, string> = {
  FinTech: '/images/industries/cards/finance.webp',
  Healthcare: '/images/industries/cards/healthcare.webp',
  Education: '/images/industries/cards/education.webp',
  Entertainment: '/images/industries/cards/entertainment.webp',
  Mobility: '/images/industries/cards/emobility.webp',
  'Hospitality & Food': '/images/industries/cards/travel.webp',
  Enterprise: '/images/industries/cards/startup.webp',
  Lifestyle: '/images/industries/cards/fitness.webp',
};

const representIcons: Record<string, string> = {
  '50+ Digital Products': 'M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h10v2H4v-2z',
  'Several Industries': 'M3 21V7l9-4 9 4v14h-6v-6H9v6H3zm2-2h2v-4h10v4h2V8.5L12 5.2 5 8.5V19z',
  'Business-driven development': 'M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z',
  'Scalable digital experiences': 'M4 18h16v2H4v-2zm2-4h2v4H6v-4zm4-3h2v7h-2v-7zm4-3h2v10h-2V8zm4-4h2v14h-2V4z',
};

function initials(name: string) {
  const parts = name.replace(/[^A-Za-z0-9 ]/g, ' ').split(' ').filter(Boolean);
  return parts.slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

function mediaKey(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/** Mount next/image only when the card is near the viewport — stops all 58 cards fetching at once. */
function LazyCardImage({
  src,
  alt,
  className,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(priority);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  useEffect(() => {
    if (active) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setActive(true);
        observer.disconnect();
      },
      { rootMargin: '160px 0px', threshold: 0.01 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div ref={ref} className={`${styles.cardMediaSlot}${loaded ? ` ${styles.cardMediaSlotLoaded}` : ''}`}>
      {!loaded && (
        <span className={styles.cardMediaLoading} aria-hidden="true">
          <span className={styles.cardMediaSpinner} />
        </span>
      )}
      {active ? (
        <Image
          className={`${className ?? ''} ${styles.cardMediaImage}${loaded ? ` ${styles.cardMediaImageLoaded}` : ''}`}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          unoptimized
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
      ) : null}
    </div>
  );
}

function ProjectCard({ project, priority = false }: { project: PortfolioHomeProject; priority?: boolean }) {
  const media = projectMedia[mediaKey(project.name)];
  const body = (
    <>
      <div className={styles.cardCopy}>
        <div className={styles.cardBrand}>
          {media?.logo ? (
            <span className={styles.logoImage}>
              <LazyCardImage src={media.logo} alt="" sizes="46px" />
            </span>
          ) : (
            <span className={styles.logoFallback} aria-hidden="true">{initials(project.name)}</span>
          )}
          <span>{project.label}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <span className={project.href ? styles.cardLink : styles.cardLinkDisabled}>
          {project.href ? <>View project <CtaArrowIcon /></> : 'Coming soon'}
        </span>
      </div>
      <div className={styles.cardVisual}>
        {media && (
          <div className={styles.cardVisualFrame}>
            <LazyCardImage
              className={`${styles.projectImage} ${media.fit === 'cover' ? styles.projectImageCover : styles.projectImageContain}`}
              src={media.image}
              alt={media.imageAlt}
              sizes="(max-width: 700px) 92vw, (max-width: 920px) 46vw, 28vw"
              priority={priority}
            />
          </div>
        )}
      </div>
    </>
  );

  const className = `${styles.projectCard} ${styles[media?.accent ?? 'blue']}`;

  if (!project.href) {
    return <article className={className}>{body}</article>;
  }

  return (
    <Link href={project.href} className={className} target="_blank" rel="noopener noreferrer">
      {body}
    </Link>
  );
}

export function PortfolioListing() {
  const { openPopupModal } = useContactModal();
  const reduce = useReducedMotion();
  const [titleLead] = portfolioHero.title.split(portfolioHero.titleAccent);
  // First paint: only the main hero image. Side shots wait until idle so they don't compete.
  const [heroExtras, setHeroExtras] = useState(false);

  useEffect(() => {
    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (idleWindow.requestIdleCallback) {
      const id = idleWindow.requestIdleCallback(() => setHeroExtras(true), { timeout: 2200 });
      return () => idleWindow.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setHeroExtras(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={styles.page} data-no-scroll-reveal>
      <section className={styles.hero} aria-labelledby="portfolio-title">
        <div className={styles.heroBackdrop} aria-hidden="true" />
        <div className={`wrap ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <motion.span
              className={styles.eyebrow}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: portfolioEase }}
            >
              {portfolioHero.eyebrow}
            </motion.span>
            <motion.h1
              id="portfolio-title"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: reduce ? 0 : 0.08, ease: portfolioEase }}
            >
              {titleLead}
              <span>{portfolioHero.titleAccent}</span>
            </motion.h1>
            <motion.p
              className={styles.heroLead}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: reduce ? 0 : 0.16, ease: portfolioEase }}
            >
              {portfolioHero.lead}
            </motion.p>
            <motion.div
              className={styles.heroActions}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: reduce ? 0 : 0.24, ease: portfolioEase }}
            >
              <a className="btn" href="#complete-portfolio">
                Explore projects <span aria-hidden="true">↘</span>
              </a>
              <button type="button" className={styles.secondaryButton} onClick={openPopupModal}>
                Start a conversation
              </button>
            </motion.div>
          </div>

          <motion.div
            className={styles.heroVisual}
            initial={reduce ? false : { x: 28, scale: 0.98 }}
            animate={{ x: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: reduce ? 0 : 0.08, ease: portfolioEase }}
            aria-hidden="true"
          >
            <div className={`${styles.heroProduct} ${styles.heroProductMain}`}>
              <Image
                src="/images/portfolio-hero/tovride.webp"
                alt=""
                fill
                priority
                unoptimized
                sizes="(max-width: 900px) 74vw, 40vw"
              />
            </div>
            {heroExtras ? (
              <>
                <motion.div
                  className={`${styles.heroProduct} ${styles.heroProductTop}`}
                  animate={reduce ? undefined : { y: [0, -9, 0] }}
                  transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Image
                    src="/images/portfolio-hero/boomflix.webp"
                    alt=""
                    fill
                    loading="lazy"
                    unoptimized
                    sizes="(max-width: 900px) 38vw, 19vw"
                  />
                </motion.div>
                <motion.div
                  className={`${styles.heroProduct} ${styles.heroProductBottom}`}
                  animate={reduce ? undefined : { y: [0, 8, 0] }}
                  transition={{ duration: 6.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Image
                    src="/images/portfolio-hero/circo.webp"
                    alt=""
                    fill
                    loading="lazy"
                    unoptimized
                    sizes="(max-width: 900px) 36vw, 18vw"
                  />
                </motion.div>
              </>
            ) : null}
            <span className={styles.heroChip}>50+ digital products</span>
          </motion.div>
        </div>
      </section>

      <section className={styles.catalogIntro} aria-labelledby="catalog-title">
        <div className="wrap">
          <PortfolioReveal className={styles.catalogIntroHead}>
            <h2 id="catalog-title">Digital Products Across Industries</h2>
            <p>Our portfolio consists of products that are focused on a variety of different business needs. You can explore the full list of our solutions below.</p>
          </PortfolioReveal>
          <div className={styles.catalogNavShell}>
            <nav className={styles.catalogNav} aria-label="Portfolio categories">
              {portfolioCatalog.map((group) => (
                <a key={group.id} href={`#${group.id}`}>{group.title}</a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={720}>
        <section className={styles.work} id="featured-projects" aria-label="Featured projects">
          <div className="wrap">
            <div className={styles.projectGrid}>
              {featuredProjects.map((project, index) => (
                <PortfolioReveal className={styles.projectCardReveal} key={`featured-${project.name}`} delay={(index % 2) * 0.06} y={22}>
                  <ProjectCard project={project} priority={index < 2} />
                </PortfolioReveal>
              ))}
            </div>
          </div>
        </section>
      </LazyMount>

      <section className={styles.catalog} id="complete-portfolio" aria-label="Complete portfolio">
        <div className="wrap">
          {portfolioCatalog.map((group) => (
            <LazyMount
              key={group.id}
              rootMargin="140px 0px"
              fallback={<div className={styles.categoryBlock} id={group.id}><h3>{group.title}</h3><SectionSkeleton variant="grid" /></div>}
              minHeight={520}
            >
              <div id={group.id} className={styles.categoryBlock}>
                <h3>{group.title}</h3>
                <div className={styles.projectGrid}>
                  {group.projects.map((project, index) => (
                    <PortfolioReveal className={styles.projectCardReveal} key={`${group.id}-${project.name}`} delay={(index % 2) * 0.06} y={22}>
                      <ProjectCard project={project} />
                    </PortfolioReveal>
                  ))}
                </div>
              </div>
            </LazyMount>
          ))}
        </div>
      </section>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={360}>
        <section className={styles.represent} aria-labelledby="represent-title">
          <div className="wrap">
            <PortfolioReveal className={styles.representHead}>
              <h2 id="represent-title">{portfolioRepresents.title}</h2>
            </PortfolioReveal>
            <div className={styles.representGrid}>
              {portfolioRepresents.items.map((item, index) => (
                <PortfolioReveal key={item.title} delay={index * 0.05} y={20}>
                  <article className={styles.representCard}>
                    <span className={styles.representIcon} aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                        <path d={representIcons[item.title] ?? representIcons['50+ Digital Products']} />
                      </svg>
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </PortfolioReveal>
              ))}
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <CaseStudyIndustryCta
          openContactPopup
          id="portfolio-list-mid-cta"
          titleId="portfolio-list-mid-cta-title"
          eyebrow="Ready to build"
          title="Have a Product Idea? Let's Build It Together"
          description="From concept to launch, we design and develop digital products across industries — web, mobile, AI, and more."
          buttonLabel={portfolioFinalCta.button}
          image="/images/portfolio-hero/boomflix.webp"
          imageAlt="Digital product showcase"
        />
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
        <AiDevelopmentServicesSection
          eyebrow={portfolioIndustries.subtitle}
          title={portfolioIndustries.title}
          items={portfolioIndustries.items.map((item) => ({
            title: item.title,
            description: item.text,
            image: industryImages[item.title],
          }))}
          headingId="industries-title"
          ariaLabel="Industries served by MyCloudPulse"
          columns={4}
          showNumbers={false}
        />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <section className={styles.why} aria-labelledby="why-title">
          <div className="wrap">
            <PortfolioReveal className={styles.sectionHead}>
              <span className={styles.eyebrow}>{portfolioWhy.subtitle}</span>
              <h2 id="why-title">{portfolioWhy.title}</h2>
            </PortfolioReveal>
            <div className={styles.whyGrid}>
              {portfolioWhy.items.map((item) => (
                <article key={item.title} className={styles.whyCard}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={320}>
        <section className={styles.cta} aria-labelledby="portfolio-cta-title">
          <div className="wrap">
            <PortfolioReveal className={styles.ctaInner} y={20}>
              <span className={styles.ctaGlow} aria-hidden="true" />
              <div>
                <span className={styles.ctaEyebrow}>{portfolioFinalCta.eyebrow}</span>
                <h2 id="portfolio-cta-title">{portfolioFinalCta.title}</h2>
                {portfolioFinalCta.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <button type="button" className={styles.ctaButton} onClick={openPopupModal}>
                {portfolioFinalCta.button} <CtaArrowIcon />
              </button>
            </PortfolioReveal>
          </div>
        </section>
      </LazyMount>
    </div>
  );
}
