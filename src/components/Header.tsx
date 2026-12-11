'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SiteLink as NavHref } from '@/components/SiteLink';
import { usePathname, useRouter } from 'next/navigation';
import { isCpadminPath } from '@/lib/isCpadminPath';
import { contact } from '@/data/company';
import { digitalMenuFeatured, digitalNav } from '@/data/digital/nav';
import {
  megaNav,
  type MegaItem,
  type MegaLink,
  type MegaPanel as MegaPanelData,
  type MegaResource,
  type PortfolioProject,
} from '@/data/megaNav';
import type { BlogMenuPayload } from '@/lib/blogMenu';
import { MenuIcon } from '@/components/MenuIcon';
import { useContactModal } from '@/components/ContactModalProvider';

function buildResourcesMegaItem(
  base: MegaItem,
  menu: BlogMenuPayload | null,
): MegaItem {
  const recent = menu?.recent ?? [];
  const leftPosts = recent.slice(0, 3);
  const midPosts = recent.slice(3, 6);

  const toLinks = (posts: typeof recent) =>
    posts.map((post) => ({
      label: post.title,
      href: post.href,
      icon: 'newspaper',
    }));

  const toResources = (posts: typeof recent): MegaResource[] =>
    posts.map((post) => ({
      title: post.title,
      href: post.href,
      image: post.image,
      imageAlt: post.imageAlt ?? post.title,
    }));

  const [leftBase, midBase] = base.panels;
  const featured = menu?.featured;

  return {
    ...base,
    panels: [
      {
        ...(leftBase ?? {
          id: 'recent-left',
          label: 'Recent Blogs',
          href: '/blog',
          heading: 'Recent Blogs',
          viewAll: { label: 'View All Blogs', href: '/blog' },
          links: [],
        }),
        links: toLinks(leftPosts),
        resources: toResources(leftPosts),
      },
      {
        ...(midBase ?? {
          id: 'recent-mid',
          label: 'More Recent Blogs',
          href: '/blog',
          links: [],
        }),
        links: toLinks(midPosts),
        resources: toResources(midPosts),
      },
    ],
    featured: featured
      ? {
          eyebrow: featured.eyebrow,
          title: featured.title,
          href: featured.href,
          linkLabel: featured.linkLabel,
          image: featured.image,
          imageAlt: featured.imageAlt,
        }
      : base.featured,
  };
}

const megaMenuVideos: Record<string, string> = {
  pulseai: '/images/about/pulseai-menu-video.mp4',
  services: '/images/about/services-header-video.mp4',
  industries: '/images/about/industry-menu-video.mp4',
};

const portfolioMenuItem = megaNav.find((item) => item.id === 'portfolio');
const portfolioMenuPreloadUrls = [
  ...(portfolioMenuItem?.projects?.map((project) => project.logo).filter(Boolean) ?? []),
  portfolioMenuItem?.featured?.image,
].filter((url): url is string => Boolean(url));

function preloadPortfolioMenuImages() {
  if (typeof window === 'undefined') return;
  portfolioMenuPreloadUrls.forEach((url) => {
    const img = new window.Image();
    img.decoding = 'async';
    img.src = url;
  });
}

function Chevron({ up = false }: { up?: boolean }) {
  return (
    <svg
      className={`chev${up ? ' is-up' : ''}`}
      width="10"
      height="10"
      viewBox="0 0 12 12"
      aria-hidden="true"
    >
      <path
        d="M2.5 4.2 6 7.8 9.5 4.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.28-.28.7-.37 1.08-.24 1.2.4 2.5.62 3.82.62.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.6 21 3 13.4 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.32.22 2.62.62 3.82.13.38.04.8-.24 1.08L6.6 10.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MegaColumns({
  columns,
  onClose,
  showActive = false,
}: {
  columns: NonNullable<MegaItem['columns']>;
  onClose: () => void;
  showActive?: boolean;
}) {
  const pathname = usePathname();

  return (
    <div className="mega-cols">
      {columns.map((col) => (
        <ul className="mega-col-links" key={col.id}>
          {col.links.map((link) => (
            <li key={link.label}>
              <MegaMenuLink
                link={link}
                onClose={onClose}
                isCurrent={showActive && pathname === link.href}
              />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function MegaMenuLink({
  link,
  onClose,
  isCurrent = false,
}: {
  link: MegaLink;
  onClose?: () => void;
  isCurrent?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { closeModal } = useContactModal();

  const content = (
    <>
      {link.icon ? <MenuIcon name={link.icon} /> : null}
      <span className="mega-menu-label">{link.label}</span>
    </>
  );

  if (!link.href) {
    return (
      <span className="mega-menu-item mega-link-disabled" aria-disabled="true">
        {content}
      </span>
    );
  }

  const isContactLink = link.href === '/contact' || link.href === '/contact/';

  return (
    <NavHref
      href={link.href}
      className={`mega-menu-item${isCurrent ? ' is-current' : ''}`}
      aria-current={isCurrent ? 'page' : undefined}
      onClick={(event) => {
        if (isContactLink) {
          event.preventDefault();
          closeModal();
          onClose?.();
          if (pathname !== '/contact') router.push('/contact');
          return;
        }
        onClose?.();
      }}
    >
      {content}
    </NavHref>
  );
}

function PortfolioProjectCard({
  project,
  onClose,
  compact = false,
}: {
  project: PortfolioProject;
  onClose?: () => void;
  compact?: boolean;
}) {
  const content = (
    <>
      <span className="portfolio-project-mark" aria-hidden="true">
        {project.logo ? (
          <Image
            src={project.logo}
            alt=""
            width={80}
            height={80}
            sizes="80px"
            unoptimized
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="portfolio-project-logo"
          />
        ) : (
          project.initials
        )}
      </span>
      <span className="portfolio-project-copy">
        <strong>{project.name}</strong>
        <span>{project.description}</span>
      </span>
    </>
  );

  const className = `portfolio-project-card${compact ? ' portfolio-project-card--compact' : ''}`;

  if (!project.href) {
    return (
      <div className={`${className} portfolio-project-card--static`}>
        {content}
      </div>
    );
  }

  return (
    <NavHref href={project.href} className={className} onClick={onClose}>
      {content}
    </NavHref>
  );
}

function PortfolioMegaPanel({
  projects,
  featured,
  onClose,
}: {
  projects: PortfolioProject[];
  featured: MegaItem['featured'];
  onClose: () => void;
}) {
  return (
    <div
      className="mega-panel mega-panel--columns-featured mega-panel--portfolio"
      role="region"
      aria-label="Portfolio menu"
    >
      <div className="portfolio-mega-inner">
        <div className="portfolio-mega-main">
          <div className="portfolio-project-grid">
            {projects.map((project) => (
              <PortfolioProjectCard key={project.name} project={project} onClose={onClose} />
            ))}
          </div>
          <div className="portfolio-mega-footer">
            <NavHref href="/portfolio" className="portfolio-mega-view" onClick={onClose}>
              View all projects <ArrowRight />
            </NavHref>
          </div>
        </div>
        <FeaturedInsight featured={featured} onClose={onClose} />
      </div>
    </div>
  );
}

function FeaturedInsight({
  featured,
  onClose,
  videoSrc,
  shouldPlay = false,
}: {
  featured: MegaItem['featured'];
  onClose: () => void;
  videoSrc?: string;
  shouldPlay?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotionPreference = () => setMotionAllowed(!motionQuery.matches);

    syncMotionPreference();
    motionQuery.addEventListener('change', syncMotionPreference);
    return () => motionQuery.removeEventListener('change', syncMotionPreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const resetVideo = () => {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Metadata may not be available yet; the video is already paused.
      }
    };

    if (!shouldPlay || !motionAllowed) {
      resetVideo();
      return;
    }

    let cancelled = false;
    let retryPending = false;

    const startVideo = () => {
      if (cancelled) return;

      video.muted = true;
      try {
        video.currentTime = 0;
      } catch {
        // The autoplay attribute will start playback once media data is available.
      }

      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          if (cancelled || retryPending) return;
          retryPending = true;
          video.addEventListener('canplay', startVideo, { once: true });
        });
      }
    };

    startVideo();

    return () => {
      cancelled = true;
      video.removeEventListener('canplay', startVideo);
      resetVideo();
    };
  }, [motionAllowed, shouldPlay, videoSrc]);

  if (!featured?.title || !featured.href) {
    return null;
  }

  return (
    <div className="mega-right">
      <p className="mega-feat-label">{featured.eyebrow}</p>
      <NavHref href={featured.href} className="mega-feat" onClick={onClose}>
        <div className="mega-feat-media">
          {videoSrc && motionAllowed ? (
            <video
              ref={videoRef}
              className="mega-feat-video"
              autoPlay={shouldPlay}
              muted
              playsInline
              preload="metadata"
              poster={featured.image || undefined}
              aria-hidden="true"
              tabIndex={-1}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          ) : featured.image ? (
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              sizes="320px"
              unoptimized
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="mega-feat-img"
            />
          ) : (
            <span className="mega-feat-img mega-feat-img--empty" aria-hidden="true" />
          )}
        </div>
        <div className="mega-feat-body">
          <strong>{featured.title}</strong>
          {featured.description ? (
            <span className="mega-feat-description">{featured.description}</span>
          ) : null}
          <span className="mega-feat-link">{featured.linkLabel}</span>
        </div>
      </NavHref>
    </div>
  );
}

function ResourcesPanel({
  panel,
  onClose,
  reserveHead = false,
}: {
  panel: MegaPanelData;
  onClose: () => void;
  reserveHead?: boolean;
}) {
  const resources = panel.resources ?? [];
  const showHead = Boolean(panel.heading || panel.viewAll);

  return (
    <div className="mega-resources">
      {showHead ? (
        <div className="mega-resources-head">
          {panel.heading ? <p className="mega-resources-title">{panel.heading}</p> : <span />}
          {panel.viewAll ? (
            <NavHref href={panel.viewAll.href} className="mega-resources-all" onClick={onClose}>
              {panel.viewAll.label}
            </NavHref>
          ) : null}
        </div>
      ) : reserveHead ? (
        <div className="mega-resources-head mega-resources-head--spacer" aria-hidden="true" />
      ) : null}
      <ul className="mega-resources-list">
        {resources.map((resource) => (
          <li key={resource.href}>
            <NavHref href={resource.href} className="mega-resource" onClick={onClose}>
              <span className="mega-resource-thumb" aria-hidden="true">
                {resource.image ? (
                  <Image
                    src={resource.image}
                    alt=""
                    width={128}
                    height={72}
                    unoptimized={/^https?:\/\//i.test(resource.image)}
                    className="mega-resource-img"
                  />
                ) : resource.icon ? (
                  <MenuIcon name={resource.icon} />
                ) : null}
              </span>
              <span className="mega-resource-copy">
                <strong>{resource.title}</strong>
                {resource.description ? <span>{resource.description}</span> : null}
              </span>
            </NavHref>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MegaPanel({
  item,
  panelId,
  onPanelChange,
  onClose,
  mediaShouldPlay,
}: {
  item: MegaItem;
  panelId: string;
  onPanelChange: (id: string) => void;
  onClose: () => void;
  mediaShouldPlay: boolean;
}) {
  if (item.layout === 'portfolio' && item.projects?.length) {
    return (
      <PortfolioMegaPanel
        projects={item.projects}
        featured={item.featured}
        onClose={onClose}
      />
    );
  }

  if (item.layout === 'columns-featured' && item.columns?.length) {
    const sidePanel = item.promo
      ? {
          eyebrow: item.promo.title,
          title: item.promo.titleAccent,
          href: item.promo.href,
          linkLabel: item.promo.button,
          image: item.promo.image,
          imageAlt: item.promo.imageAlt,
        }
      : item.featured;

    return (
      <div
        className={`mega-panel mega-panel--columns mega-panel--columns-featured mega-panel--${item.id}`}
        role="region"
        aria-label={`${item.label} menu`}
      >
        <div className="mega-cols-inner">
          <MegaColumns columns={item.columns} onClose={onClose} showActive />
          <FeaturedInsight
            featured={sidePanel}
            onClose={onClose}
            videoSrc={megaMenuVideos[item.id]}
            shouldPlay={mediaShouldPlay}
          />
        </div>
      </div>
    );
  }

  if (item.layout === 'columns' && item.columns?.length) {
    return (
      <div className="mega-panel mega-panel--columns" role="region" aria-label={`${item.label} menu`}>
        <div className="mega-cols-inner">
          <MegaColumns columns={item.columns} onClose={onClose} />

          {item.promo ? (
            <NavHref href={item.promo.href} className="mega-promo" onClick={onClose}>
              <div className="mega-promo-copy">
                <h3>
                  {item.promo.title} <strong>{item.promo.titleAccent}</strong>
                </h3>
                <span className="mega-promo-btn">{item.promo.button}</span>
              </div>
              <div className="mega-promo-media">
                <Image
                  src={item.promo.image}
                  alt={item.promo.imageAlt}
                  fill
                  sizes="280px"
                  className="mega-promo-img"
                />
              </div>
            </NavHref>
          ) : null}
        </div>
      </div>
    );
  }

  if (item.layout === 'resources') {
    const [leftPanel, midPanel] = item.panels;
    const hasPosts =
      Boolean(leftPanel?.resources?.length) || Boolean(midPanel?.resources?.length) || Boolean(item.featured?.title);

    return (
      <div
        className={`mega-panel mega-panel--${item.id} mega-panel--resources`}
        role="region"
        aria-label={`${item.label} menu`}
      >
        <div className="mega-inner">
          {hasPosts ? (
            <>
              <div className="mega-left">
                {leftPanel ? <ResourcesPanel panel={leftPanel} onClose={onClose} /> : null}
              </div>
              <div className="mega-mid">
                {midPanel ? (
                  <ResourcesPanel panel={midPanel} onClose={onClose} reserveHead />
                ) : null}
              </div>
              <FeaturedInsight featured={item.featured} onClose={onClose} />
            </>
          ) : (
            <div className="mega-resources mega-resources--empty">
              <p className="mega-resources-title">Recent Blogs</p>
              <p className="mega-resources-empty-copy">Loading latest articles…</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  const active = item.panels.find((p) => p.id === panelId) ?? item.panels[0];

  return (
    <div
      className={`mega-panel mega-panel--${item.id}`}
      role="region"
      aria-label={`${item.label} menu`}
    >
      <div className="mega-inner">
        <div className="mega-left">
          <div className="mega-cats">
            {item.panels.map((panel) => {
              const isOn = panel.id === active.id;
              return (
                <NavHref
                  key={panel.id}
                  href={panel.href}
                  className={`mega-cat${isOn ? ' is-on' : ''}`}
                  onMouseEnter={() => onPanelChange(panel.id)}
                  onFocus={() => onPanelChange(panel.id)}
                  onClick={onClose}
                >
                  <span>{panel.label}</span>
                  {isOn ? <ArrowRight /> : null}
                </NavHref>
              );
            })}
          </div>
          {item.cta ? (
            <div className="mega-cta">
              <p>{item.cta.text}</p>
              <NavHref href={item.cta.href} className="mega-cta-btn" onClick={onClose}>
                {item.cta.button}
              </NavHref>
            </div>
          ) : null}
        </div>

        <div className="mega-mid">
          <ul className="mega-links">
            {active.links.map((link) => (
              <li key={link.label}>
                <MegaMenuLink link={link} onClose={onClose} />
              </li>
            ))}
          </ul>
        </div>

        <FeaturedInsight featured={item.featured} onClose={onClose} />
      </div>
    </div>
  );
}

export function Header({
  initialBlogMenu = null,
}: {
  initialBlogMenu?: BlogMenuPayload | null;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [digitalOpen, setDigitalOpen] = useState(false);
  const [digitalClosing, setDigitalClosing] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [panelId, setPanelId] = useState<string>('');
  const [drawerSection, setDrawerSection] = useState<string | null>(null);
  const [megaClosing, setMegaClosing] = useState(false);
  const [blogMenu, setBlogMenu] = useState<BlogMenuPayload | null>(initialBlogMenu);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unmountTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const digitalUnmountTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { closeModal } = useContactModal();

  const navItems = megaNav.map((item) =>
    item.layout === 'resources' ? buildResourcesMegaItem(item, blogMenu) : item,
  );

  const goToContactPage = (event: { preventDefault: () => void }) => {
    event.preventDefault();
    closeModal();
    setDrawerOpen(false);
    setActiveId(null);
    setDigitalOpen(false);
    if (pathname !== '/contact') {
      router.push('/contact');
    }
  };

  const activeItem = navItems.find((m) => m.id === activeId) ?? null;

  useEffect(() => {
    let cancelled = false;

    const loadBlogMenu = async () => {
      try {
        // Absolute same-origin URL — relative `/api/...` can fail after hard
        // redirects (blog form → /thank-you) when a <base> or odd history entry exists.
        const menuUrl = new URL('/api/blog/menu', window.location.origin).toString();
        const response = await fetch(menuUrl, { cache: 'no-store' });
        if (!response.ok) return;
        const payload = (await response.json()) as BlogMenuPayload;
        if (!cancelled) {
          setBlogMenu({
            featured: payload.featured ?? null,
            recent: Array.isArray(payload.recent) ? payload.recent : [],
          });
        }
      } catch {
        // Keep server-seeded posts (or empty) rather than static placeholders.
      }
    };

    void loadBlogMenu();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setDigitalOpen(false);
    setDigitalClosing(false);
    setActiveId(null);
    setDrawerSection(null);
    setMegaClosing(false);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (unmountTimer.current) clearTimeout(unmountTimer.current);
    if (digitalUnmountTimer.current) clearTimeout(digitalUnmountTimer.current);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (unmountTimer.current) clearTimeout(unmountTimer.current);
      if (digitalUnmountTimer.current) clearTimeout(digitalUnmountTimer.current);
    };
  }, []);

  const openMega = (item: MegaItem) => {
    if (item.id === 'portfolio') preloadPortfolioMenuImages();
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (unmountTimer.current) clearTimeout(unmountTimer.current);
    if (digitalUnmountTimer.current) clearTimeout(digitalUnmountTimer.current);
    setMegaClosing(false);
    setDigitalOpen(false);
    setDigitalClosing(false);
    setActiveId(item.id);
    setPanelId(item.panels[0]?.id ?? '');
  };

  const closeMega = () => {
    if (!activeId) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (unmountTimer.current) clearTimeout(unmountTimer.current);
    setMegaClosing(true);
    unmountTimer.current = setTimeout(() => {
      setActiveId(null);
      setMegaClosing(false);
    }, 260);
  };

  const closeDigital = () => {
    if (!digitalOpen) return;
    if (digitalUnmountTimer.current) clearTimeout(digitalUnmountTimer.current);
    setDigitalClosing(true);
    digitalUnmountTimer.current = setTimeout(() => {
      setDigitalOpen(false);
      setDigitalClosing(false);
    }, 260);
  };

  const openDigital = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (unmountTimer.current) clearTimeout(unmountTimer.current);
    if (digitalUnmountTimer.current) clearTimeout(digitalUnmountTimer.current);
    setActiveId(null);
    setMegaClosing(false);
    setDigitalClosing(false);
    setDigitalOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      closeMega();
      closeDigital();
    }, 120);
  };

  const keepOpen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (unmountTimer.current) clearTimeout(unmountTimer.current);
    if (digitalUnmountTimer.current) clearTimeout(digitalUnmountTimer.current);
    setMegaClosing(false);
    setDigitalClosing(false);
  };

  if (isCpadminPath(pathname)) return null;

  return (
    <header
      className={`header${activeId ? ' is-mega-open' : ''}`}
      onMouseLeave={scheduleClose}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          closeMega();
          setDigitalOpen(false);
        }
      }}
    >
      <div className="header-inner">
        <Link href="/" className="logo" aria-label="MyCloudPulse home">
          <Image
            src="/images/mycloudpulse-logo.webp"
            alt="MyCloudPulse"
            width={226}
            height={72}
            priority
            className="logo-mark"
          />
        </Link>

        <nav className="nav" aria-label="Primary" onMouseEnter={keepOpen}>
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <div
                key={item.id}
                className={`mega-trigger${isActive ? ' is-on' : ''}`}
                onMouseEnter={() => openMega(item)}
              >
                <NavHref
                  href={item.href}
                  className={`nav-link${isActive ? ' is-on' : ''}`}
                  aria-expanded={isActive}
                  aria-haspopup="true"
                  onFocus={() => openMega(item)}
                >
                  {item.label}
                  <Chevron up={isActive} />
                </NavHref>
              </div>
            );
          })}

          <div
            className={`mega-trigger digital-nav${digitalOpen ? ' is-on' : ''}`}
            onMouseEnter={openDigital}
          >
            <Link
              href="/digital"
              className={`nav-explore${digitalOpen ? ' is-on' : ''}`}
              aria-expanded={digitalOpen}
              aria-haspopup="true"
              onFocus={openDigital}
            >
              <span className="nav-explore-text">Explore MyCloudPulse Digital</span>
              <span className="nav-explore-arrow" aria-hidden="true"><CtaArrowIcon /></span>
              <Chevron up={digitalOpen} />
            </Link>
          </div>

          <Link className="cta-call" href="/contact" onClick={goToContactPage}>
            <PhoneIcon />
            Contact Us
          </Link>
        </nav>

        <button
          className="burger"
          type="button"
          aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((v) => !v)}
        >
          {drawerOpen ? '✕' : '☰'}
        </button>
      </div>

      {digitalOpen ? (
        <div
          className={`mega-shell${digitalClosing ? ' is-closing' : ''}`}
          aria-hidden={digitalClosing}
          onMouseEnter={keepOpen}
          onMouseLeave={scheduleClose}
        >
          <div
            className="mega-panel mega-panel--columns mega-panel--columns-featured mega-panel--digital"
            role="region"
            aria-label="Digital growth menu"
          >
            <div className="mega-cols-inner">
              <div className="mega-cols">
                {[digitalNav.slice(0, 8), digitalNav.slice(8, 16), digitalNav.slice(16, 24)].map((column) => (
                  <ul key={column[0].href} className="mega-col-links">
                    {column.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={pathname === item.href ? 'is-current' : undefined}
                          onClick={() => setDigitalOpen(false)}
                        >
                          <MenuIcon name={item.icon} />
                          <span className="mega-menu-label">{item.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
              <FeaturedInsight
                featured={digitalMenuFeatured}
                onClose={() => setDigitalOpen(false)}
                videoSrc="/images/about/digital-header-video.mp4"
                shouldPlay={!digitalClosing}
              />
            </div>
          </div>
        </div>
      ) : null}

      {activeItem ? (
        <div
          key={activeItem.id}
          className={`mega-shell${megaClosing ? ' is-closing' : ''}`}
          aria-hidden={megaClosing}
          onMouseEnter={keepOpen}
          onMouseLeave={scheduleClose}
        >
          <MegaPanel
            item={activeItem}
            panelId={panelId || activeItem.panels[0].id}
            onPanelChange={setPanelId}
            onClose={closeMega}
            mediaShouldPlay={!megaClosing}
          />
        </div>
      ) : null}

      {drawerOpen ? (
        <div className="drawer">
          {navItems.map((item) => {
            const expanded = drawerSection === item.id;
            return (
              <div key={item.id} className="drawer-block">
                <button
                  type="button"
                  className={`drawer-toggle${expanded ? ' is-on' : ''}`}
                  onClick={() => setDrawerSection(expanded ? null : item.id)}
                  aria-expanded={expanded}
                >
                  {item.label}
                  <Chevron up={expanded} />
                </button>
                {expanded ? (
                  item.layout === 'portfolio' && item.projects?.length ? (
                    <div className="drawer-mega drawer-mega--portfolio">
                      <div className="drawer-portfolio-list">
                        {item.projects.map((project) => (
                          <PortfolioProjectCard
                            key={project.name}
                            project={project}
                            compact
                            onClose={() => setDrawerOpen(false)}
                          />
                        ))}
                      </div>
                      {item.cta ? (
                        <NavHref
                          href={item.cta.href}
                          className="drawer-cta"
                          onClick={() => setDrawerOpen(false)}
                        >
                          {item.cta.button}
                        </NavHref>
                      ) : null}
                    </div>
                  ) : item.layout === 'resources' ? (
                    <div className="drawer-mega">
                      <div className="drawer-panel">
                        <NavHref href="/blog" className="drawer-panel-title">
                          Recent Blogs
                        </NavHref>
                        {item.panels.flatMap((panel) => panel.links).map((link) => (
                          <MegaMenuLink
                            key={link.label}
                            link={link}
                            onClose={() => setDrawerOpen(false)}
                          />
                        ))}
                      </div>
                      <NavHref
                        href={item.featured.href}
                        className="drawer-cta"
                        onClick={() => setDrawerOpen(false)}
                      >
                        {item.featured.linkLabel}
                      </NavHref>
                    </div>
                  ) : (
                    <div className="drawer-mega">
                      {item.panels.map((panel) => (
                        <div key={panel.id} className="drawer-panel">
                          <NavHref href={panel.href} className="drawer-panel-title">
                            {panel.label}
                          </NavHref>
                          {panel.links.map((link) => (
                            <MegaMenuLink
                              key={link.label}
                              link={link}
                              onClose={() => setDrawerOpen(false)}
                              isCurrent={
                                ['pulseai', 'services', 'industries'].includes(item.id) &&
                                pathname === link.href
                              }
                            />
                          ))}
                        </div>
                      ))}
                      {(() => {
                        const drawerCta = item.promo
                          ? { href: item.promo.href, button: item.promo.button }
                          : item.cta
                            ? { href: item.cta.href, button: item.cta.button }
                            : null;
                        return drawerCta ? (
                          <NavHref
                            href={drawerCta.href}
                            className="drawer-cta"
                            onClick={() => setDrawerOpen(false)}
                          >
                            {drawerCta.button}
                          </NavHref>
                        ) : null;
                      })()}
                    </div>
                  )
                ) : null}
              </div>
            );
          })}
          <div className="drawer-block">
            <button
              type="button"
              className={`drawer-toggle${drawerSection === 'digital' ? ' is-on' : ''}`}
              onClick={() => setDrawerSection(drawerSection === 'digital' ? null : 'digital')}
              aria-expanded={drawerSection === 'digital'}
            >
              Explore MyCloudPulse Digital
              <Chevron up={drawerSection === 'digital'} />
            </button>
            {drawerSection === 'digital' ? (
              <div className="drawer-mega">
                <div className="drawer-panel">
                  <Link
                    href="/digital"
                    className="drawer-panel-title"
                    onClick={() => setDrawerOpen(false)}
                  >
                    Digital Overview
                  </Link>
                  {digitalNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`drawer-digital-link${pathname === item.href ? ' is-current' : ''}`}
                      onClick={() => setDrawerOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <Link className="cta-call" href="/contact" onClick={goToContactPage}>
            <PhoneIcon />
            Contact Us
          </Link>
          <a href={contact.phoneHref}>{contact.phone}</a>
        </div>
      ) : null}
    </header>
  );
}
