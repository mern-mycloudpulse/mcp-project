'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import styles from './BoomFlixTrailerModal.module.scss';

const trailer = {
  title: 'BoomFlix Platform Showcase & Video Reel',
  image: '/images/portfolio/boomflix/hero-section.webp',
};

export function BoomFlixTrailerModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(45);

  useEffect(() => {
    if (!open) {
      setPlaying(false);
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgress((value) => (value + 1) % 100);
    }, 300);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div
      className={`${styles.modalBackdrop}${open ? ` ${styles.open}` : ''}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div className={styles.modalContent} role="dialog" aria-modal="true" aria-label={trailer.title}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>
            <span>●</span>
            {trailer.title}
          </div>
          <button type="button" className={styles.modalClose} onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>
        <div className={styles.modalVideo}>
          <Image src={trailer.image} alt="Video Player Preview" width={1280} height={720} />
          <div className={styles.videoOverlay}>
            <div className={styles.videoMeta}>
              <span>4K ULTRA HD</span>
              <span>Preview Mode</span>
            </div>
            <div className={styles.videoControls}>
              <button
                type="button"
                className={styles.playBtn}
                aria-label={playing ? 'Pause' : 'Play'}
                onClick={() => setPlaying((value) => !value)}
              >
                {playing ? '⏸' : '▶'}
              </button>
              <div className={styles.timeline}>
                <div className={styles.timelineFill} style={{ width: `${progress}%` }} />
              </div>
              <span className={styles.videoTime}>01:24 / 03:10</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
