'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './BoomFlixToc.module.scss';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'Challenges' },
  { id: 'solution', label: 'Solutions' },
  { id: 'process', label: 'Development Story' },
  { id: 'features', label: 'Features' },
  { id: 'experience', label: 'Experience' },
  { id: 'technology', label: 'Technologies' },
  { id: 'visuals', label: 'Gallery' },
  { id: 'results', label: 'Results' },
  { id: 'faq', label: 'FAQs' },
] as const;

const headerOffset = 96;

export function BoomFlixToc() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(sections[0].id);
  const suppressOpen = useRef(false);

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;

    const update = () => {
      const marker = window.scrollY + headerOffset + 24;
      let current = nodes[0].id;
      nodes.forEach((node) => {
        if (node.getBoundingClientRect().top + window.scrollY <= marker) current = node.id;
      });
      setActiveId(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const reveal = () => {
    if (suppressOpen.current) return;
    setOpen(true);
  };

  const collapse = () => {
    setOpen(false);
    window.requestAnimationFrame(() => {
      suppressOpen.current = false;
    });
  };

  const goTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    setActiveId(id);
    suppressOpen.current = true;
    setOpen(false);
  };

  return (
    <nav
      className={`${styles.toc} ${open ? styles.open : ''}`}
      aria-label="Table of contents"
      onMouseEnter={reveal}
      onMouseLeave={collapse}
      onFocus={reveal}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) collapse();
      }}
    >
      <ul>
        {sections.map((section) => {
          const active = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={active ? styles.active : undefined}
                aria-current={active ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  const fromKeyboard = event.detail === 0;
                  if (!open && !fromKeyboard) {
                    setOpen(true);
                    return;
                  }
                  goTo(section.id);
                }}
              >
                <span className={styles.label}>{section.label}</span>
                <span className={styles.dash} aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
