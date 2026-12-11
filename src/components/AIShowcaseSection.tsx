'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ContactPopupButton } from '@/components/ContactPopupButton';
import styles from './AIShowcaseSection.module.scss';

const VIDEO_SRC = '/images/about/PulseAI.mp4';
const POSTER_SRC = '/images/about/PulseAI-poster.webp';
const DESKTOP_MQ = '(min-width: 901px)';

const showcaseTitle = 'Building AI Ecosystems That Move Businesses Forward';

const capabilities = [
  {
    number: '01',
    title: 'Generative AI & Intelligent Agents',
    items: ['AI Agents', 'AI Chatbots', 'RAG Solutions', 'AI Coding Assistants', 'Custom LLM Solutions'],
    icon: <><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="4"/></>,
  },
  {
    number: '02',
    title: 'Computer Vision',
    items: ['Object Detection', 'Image Recognition', 'Quality Inspection', 'Facial Recognition', 'Visual Analytics'],
    icon: <><path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z"/><circle cx="12" cy="12" r="2.7"/></>,
  },
  {
    number: '03',
    title: 'Data & AI Engineering',
    items: ['AI-ready Data Pipelines', 'Data Engineering', 'Model Integration', 'Predictive Analytics', 'AI Deployment'],
    icon: <><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v7c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 12v7c0 1.7 3.1 3 7 3s7-1.3 7-3v-7"/></>,
  },
] as const;

export function AIShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isEntered, setIsEntered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsEntered(true);
        observer.disconnect();
      },
      { threshold: 0.05, rootMargin: '120px 0px 0px 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Load/play video only on desktop — mobile CSS hides the left block entirely.
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!isDesktop || !video || !section) {
      setVideoReady(false);
      if (video) video.pause();
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let started = false;
    const startVideo = () => {
      if (started) return;
      started = true;
      video.preload = 'auto';
      const play = () => {
        setVideoReady(true);
        video.play().catch(() => undefined);
      };
      if (video.readyState >= 2) play();
      else video.addEventListener('loadeddata', play, { once: true });
      video.load();
    };

    if (typeof IntersectionObserver === 'undefined') {
      startVideo();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        startVideo();
        observer.disconnect();
      },
      { rootMargin: '120px 0px', threshold: 0.01 },
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [isDesktop]);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${isEntered ? styles.entered : ''} ${videoReady ? styles.videoReady : ''}`}
      aria-labelledby="pulse-ai-showcase-title"
      data-no-scroll-reveal
    >
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.layout}>
        <figure className={styles.visual}>
          <div className={styles.media} aria-hidden="true">
            <Image
              className={styles.poster}
              src={POSTER_SRC}
              alt=""
              fill
              sizes="(max-width: 900px) 0px, 48vw"
              unoptimized
              loading="lazy"
              decoding="async"
            />
            {isDesktop ? (
              <video
                ref={videoRef}
                className={styles.bgVideo}
                muted
                loop
                playsInline
                preload="none"
                poster={POSTER_SRC}
                tabIndex={-1}
              >
                <source src={VIDEO_SRC} type="video/mp4" />
              </video>
            ) : null}
            <span className={styles.mediaShade} />
          </div>

          <figcaption className={styles.visualBrand}>
            <span className={styles.brandPulse} aria-hidden="true" />
            <strong>Pulse<span>AI</span></strong>
            <small>Intelligence engineered for production</small>
          </figcaption>
          <div className={styles.visualSignal} aria-hidden="true">
            <span>Enterprise AI</span>
            <strong>Secure · Scalable · Connected</strong>
          </div>
        </figure>

        <div className={styles.content}>
          <header className={styles.heading}>
            <span className={styles.eyebrow}>PulseAI</span>
            <h2 id="pulse-ai-showcase-title" aria-label={showcaseTitle}>
              {showcaseTitle.split(' ').map((word, wordIndex, words) => {
                const characterOffset = words
                  .slice(0, wordIndex)
                  .reduce((total, precedingWord) => total + precedingWord.length, 0);

                return (
                  <span className={styles.titleWord} aria-hidden="true" key={`${word}-${wordIndex}`}>
                    {word.split('').map((character, characterIndex) => (
                      <span
                        className={styles.titleCharacter}
                        style={{
                          '--character-delay': `${40 + (characterOffset + characterIndex) * 6}ms`,
                        } as CSSProperties}
                        key={`${character}-${characterIndex}`}
                      >
                        {character}
                      </span>
                    ))}
                  </span>
                );
              })}
            </h2>
            <p>
              From intelligent agents and generative AI to computer vision and data engineering,
              MyCloudPulse helps businesses turn AI into secure, scalable, production-ready solutions.
            </p>
          </header>

          <div className={styles.capabilities}>
            {capabilities.map((capability) => (
              <article className={styles.capability} key={capability.title}>
                <div className={styles.cardTop}>
                  <span className={styles.icon} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      {capability.icon}
                    </svg>
                  </span>
                  <span className={styles.number}>{capability.number}</span>
                </div>
                <h3>{capability.title}</h3>
                <ul>
                  {capability.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <div className={styles.actions}>
            <ContactPopupButton className="btn">
              Book Your AI Consultation <CtaArrowIcon />
            </ContactPopupButton>
            <Link className={`btn btn-ghost ${styles.secondary}`} href="/ai-development">
              Explore PulseAI <CtaArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
