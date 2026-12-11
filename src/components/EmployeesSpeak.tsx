'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { LazyImage } from '@/components/LazyImage';
import { employeesSpeak } from '@/data/employeesSpeak';
import styles from './EmployeesSpeak.module.scss';

const PlayIcon = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
    <path
      d="M12.9537 6.13031L3.12371 0.290469C2.80269 0.0972882 2.4388 -0.00291078 2.06906 6.4375e-05C1.69933 0.00303953 1.33693 0.109083 1.01875 0.307407C0.70876 0.494094 0.451219 0.763853 0.272289 1.08928C0.0933594 1.4147 -0.00058398 1.7842 2.7314e-06 2.16023V13.8399C-0.00058398 14.2159 0.0933594 14.5854 0.272289 14.9109C0.451219 15.2363 0.70876 15.5061 1.01875 15.6927C1.33696 15.891 1.69935 15.997 2.06906 15.9999C2.43878 16.0029 2.80266 15.9028 3.12371 15.7097L12.9537 9.86984C13.2708 9.68491 13.535 9.41398 13.719 9.08518C13.903 8.75638 14 8.38171 14 8.00007C14 7.61844 13.903 7.24377 13.719 6.91497C13.535 6.58617 13.2708 6.31524 12.9537 6.13031Z"
      fill="currentColor"
    />
  </svg>
);

export function EmployeesSpeak() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateNav = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < max - 8);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateNav();
    track.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);
    return () => {
      track.removeEventListener('scroll', updateNav);
      window.removeEventListener('resize', updateNav);
    };
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveVideo(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeVideo]);

  const scrollByCard = (dir: -1 | 1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 18;
    track.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };

  return (
    <section className={styles.section} aria-labelledby="employees-speak-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <div className={styles.copy}>
            <h2 id="employees-speak-title">{employeesSpeak.title}</h2>
            <p>{employeesSpeak.lead}</p>
          </div>
          <Link className={styles.cta} href={employeesSpeak.ctaHref}>
            {employeesSpeak.ctaLabel}
            <span aria-hidden="true">
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path
                  d="M13.8137 4.55045L9.35909 0.175445C9.23907 0.0615964 9.07832 -0.00140039 8.91147 2.36265e-05C8.74461 0.00144764 8.585 0.0671784 8.46702 0.183058C8.34903 0.298939 8.2821 0.455696 8.28065 0.619569C8.2792 0.783442 8.34334 0.941319 8.45926 1.05919L11.8276 4.36732H0.63637C0.467594 4.36732 0.305731 4.43317 0.186388 4.55038C0.0670459 4.66759 0 4.82656 0 4.99232C0 5.15808 0.0670459 5.31705 0.186388 5.43426C0.305731 5.55147 0.467594 5.61732 0.63637 5.61732H11.8276L8.45926 8.92544C8.39849 8.9831 8.35001 9.05206 8.31665 9.12832C8.2833 9.20457 8.26575 9.28658 8.26501 9.36957C8.26428 9.45256 8.28038 9.53486 8.31238 9.61167C8.34437 9.68848 8.39163 9.75826 8.45138 9.81694C8.51113 9.87562 8.58218 9.92203 8.66039 9.95346C8.7386 9.98488 8.82239 10.0007 8.90689 9.99998C8.99138 9.99926 9.07489 9.98201 9.15253 9.94926C9.23017 9.9165 9.30039 9.86889 9.35909 9.8092L13.8137 5.43419C13.933 5.31699 14 5.15805 14 4.99232C14 4.82659 13.933 4.66765 13.8137 4.55045Z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </Link>
        </div>

        <div className={styles.slider}>
          <div className={styles.track} ref={trackRef} tabIndex={0} aria-label="Employee video testimonials">
            {employeesSpeak.items.map((employee) => (
              <article className={styles.card} key={employee.name}>
                <figure className={styles.media}>
                  <LazyImage src={employee.image} alt={employee.name} />
                  <button
                    type="button"
                    className={styles.play}
                    aria-label={`Play video from ${employee.name}`}
                    onClick={() => setActiveVideo(employee.videoId)}
                  >
                    <PlayIcon />
                  </button>
                </figure>
                <div className={styles.meta}>
                  <span className={styles.role}>{employee.role}</span>
                  <h3 className={styles.name}>{employee.name}</h3>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.nav}>
            <button type="button" aria-label="Previous employees" onClick={() => scrollByCard(-1)} disabled={!canPrev}>
              <svg width="11" height="20" viewBox="0 0 11 20" fill="none" aria-hidden="true">
                <path
                  d="M10.4341 20.0762C10.7053 19.805 10.7053 19.3654 10.4341 19.0942L1.61952 10.2796L10.4341 1.46497C10.7053 1.19379 10.7053 0.754138 10.4341 0.482966C10.163 0.211794 9.72331 0.211794 9.45214 0.482966L0.38296 9.55214C-0.0188 9.9539 -0.0188 10.6053 0.38296 11.007L9.45214 20.0762C9.72331 20.3474 10.163 20.3474 10.4341 20.0762Z"
                  fill="currentColor"
                />
              </svg>
            </button>
            <button type="button" aria-label="Next employees" onClick={() => scrollByCard(1)} disabled={!canNext}>
              <svg width="11" height="20" viewBox="0 0 11 20" fill="none" aria-hidden="true">
                <path
                  d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {activeVideo ? (
        <div className={styles.modal} role="presentation" onClick={() => setActiveVideo(null)}>
          <div
            className={styles.modalDialog}
            role="dialog"
            aria-modal="true"
            aria-label="Employee video"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className={styles.modalClose} aria-label="Close video" onClick={() => setActiveVideo(null)}>
              ×
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
              title="Employee Speak video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
