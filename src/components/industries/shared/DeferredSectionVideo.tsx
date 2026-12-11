'use client';

import { useEffect, useRef } from 'react';

/** Plays muted looping video only once near the viewport — avoids heavy early downloads. */
export function DeferredSectionVideo({
  src,
  poster,
}: {
  src: string;
  poster?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === 'undefined') return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return;
        started = true;
        video.preload = 'metadata';
        const play = () => {
          video.play().catch(() => undefined);
        };
        if (video.readyState >= 2) play();
        else video.addEventListener('loadeddata', play, { once: true });
        video.load();
        observer.disconnect();
      },
      { rootMargin: '180px 0px', threshold: 0.05 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video ref={ref} muted loop playsInline preload="none" poster={poster} aria-hidden="true">
      <source src={src} type="video/mp4" />
    </video>
  );
}
