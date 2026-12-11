'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { IndustryImage } from './IndustryImage';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

import styles from './IndustryPortfolioSection.module.scss';



export type PortfolioProject = {
  name: string;
  href: string;
  content: Array<{ title: string; description: string }>;
  cta?: string;
  image?: string;
  imageAlt?: string;
  links?: Array<{ label: string; href: string; icon: 'play' | 'web' }>;
};

type Props = {
  id: string;
  title: string;
  description: string;
  projects: PortfolioProject[];
  kicker?: string;
  action?: { label: string; href: string };
  theme?: 'food' | 'dating';
};

function externalLinkRel(href: string) {
  const url = new URL(href, 'https://mycloudpulse.com');
  const isExternal = ['http:', 'https:'].includes(url.protocol)
    && url.hostname !== 'mycloudpulse.com'
    && !url.hostname.endsWith('.mycloudpulse.com');
  return isExternal ? 'noopener noreferrer nofollow' : 'noopener noreferrer';
}

function PlayMark() {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true">
      <path fill="#34A853" d="M325.3 234.3 104.6 13l280.8 161.2-60.1 60.1z" />
      <path fill="#FBBC04" d="M325.3 277.7l60.1 60.1L104.6 499 325.3 277.7z" />
      <path fill="#4285F4" d="M472.2 225.6l-60.1-34.7-65.7 64.5 65.7 64.5 60.1-34.7c18-10.3 18-28.7 0-39.6z" />
      <path fill="#EA4335" d="M104.6 499c-16.3-9.4-26.6-26.3-26.6-46.2V59.2c0-19.9 10.3-36.8 26.6-46.2l220.7 221.4L104.6 499z" />
    </svg>
  );
}

function GlobeMark() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.6" stroke="currentColor" strokeWidth="1.3" />
      <ellipse cx="8" cy="8" rx="2.4" ry="5.6" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.4 8h11.2" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function IndustryPortfolioSection({
  id, title, description, projects,
  kicker = 'From the portfolio',
  action = { label: 'View Our Work', href: '/portfolio' },
  theme = 'food',
}: Props) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const cards = [...stack.querySelectorAll('article')];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = window.matchMedia('(max-width: 860px)');

    const measure = () => {
      cards.forEach((card) => { card.style.minHeight = ''; });
      if (motion.matches || narrow.matches) return;
      const tallest = Math.max(...cards.map((card) => card.offsetHeight));
      cards.forEach((card) => { card.style.minHeight = `${tallest}px`; });
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      cards.forEach((card, index) => {
        const face = card.firstElementChild;
        const next = cards[index + 1];
        if (!(face instanceof HTMLElement)) return;
        if (theme !== 'dating' || !next || motion.matches || narrow.matches) {
          face.style.filter = '';
          return;
        }
        const top = card.getBoundingClientRect().top;
        const nextTop = next.getBoundingClientRect().top;
        const height = card.getBoundingClientRect().height || 1;
        const covered = Math.min(1, Math.max(0, (height - (nextTop - top)) / height));
        face.style.filter = covered < 0.02 ? '' : `blur(${(covered * 7).toFixed(2)}px)`;
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    const onChange = () => {
      measure();
      update();
    };

    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onChange);
    motion.addEventListener('change', onChange);
    narrow.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onChange);
      motion.removeEventListener('change', onChange);
      narrow.removeEventListener('change', onChange);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [projects, theme]);

  return (
    <section className={`${styles.showcase} ${styles[theme]}`} aria-labelledby={`${id}-title`}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.intro}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          <p className={styles.lead}>{description}</p>
          <Link href={action.href} target="_blank" rel={externalLinkRel(action.href)} className={`btn ${styles.introAction}`} aria-label={`${action.label} (opens in a new tab)`}>
            {action.label} <CtaArrowIcon />
          </Link>
        </div>
        <div className={styles.stack} ref={stackRef}>
          {projects.map((project, index) => (
            <article key={project.name} className={styles.card} style={{ zIndex: index + 1 }}>
            <div className={styles.face}>
              <div className={styles.shot}>
                <IndustryImage
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 860px) 92vw, 651px"
                  unoptimized
                  loading="lazy"
                />
              </div>
              <div className={styles.copy}>
                <h3>{project.name}</h3>
                {project.content.map((block) => (
                  <div key={block.title}>
                    <h4>{block.title}</h4>
                    <p>{block.description}</p>
                  </div>
                ))}
                {project.links ? (
                  <div className={styles.stores}>
                    {project.links.map((link) => (
                      <a key={link.label} className={styles.store} href={link.href} target="_blank" rel={externalLinkRel(link.href)}>
                        {link.icon === 'play' ? <PlayMark /> : <GlobeMark />}
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
                <Link href={project.href} target="_blank" rel={externalLinkRel(project.href)} className={`btn ${styles.introAction} ${styles.cta}`} aria-label={`${project.cta ?? "View Case Study"}: ${project.name} (opens in a new tab)`}>
                  {project.cta ?? 'View Case Study'} <CtaArrowIcon />
                </Link>
              </div>
            </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
