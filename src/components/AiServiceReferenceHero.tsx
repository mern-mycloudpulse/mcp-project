'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useCallback, useEffect, useState } from 'react';
import { ContactPopupButton } from '@/components/ContactPopupButton';
import { heroImageSrc } from '@/lib/heroImageSrc';
import styles from './AiServiceReferenceHero.module.scss';

type AiServiceReferenceHeroProps = {
  title: string;
  description: string;
  cta: string;
  headingId: string;
  backgroundImage: string;
  backgroundPosition?: string;
};

export function AiServiceReferenceHero({
  title,
  description,
  cta,
  headingId,
  backgroundImage,
  backgroundPosition = 'center',
}: AiServiceReferenceHeroProps) {
  const [loaded, setLoaded] = useState(false);
  const src = heroImageSrc(backgroundImage) || backgroundImage;

  const markLoaded = useCallback(() => setLoaded(true), []);

  // Hard refresh / preload can finish before React attaches onLoad — reveal if already complete.
  const handleRef = useCallback(
    (image: HTMLImageElement | null) => {
      if (!image) return;
      if (image.complete && image.naturalWidth > 0) markLoaded();
    },
    [markLoaded],
  );

  // Safety net if a browser skips onLoad for a cached eager/preload hero.
  useEffect(() => {
    if (loaded) return;
    const id = window.setTimeout(() => setLoaded(true), 1200);
    return () => window.clearTimeout(id);
  }, [loaded, src]);

  return (
    <section className={styles.hero} aria-labelledby={headingId}>
      {/* Kick LCP download as early as possible with the original compressed asset. */}
      <link rel="preload" as="image" href={src} fetchPriority="high" />
      {!loaded ? <span className={styles.mediaLoading} aria-hidden="true" /> : null}
      {/* Native img avoids any Next/Image processing so pre-optimized heroes stay sharp. */}
      <img
        key={src}
        ref={handleRef}
        className={`${styles.background}${loaded ? ` ${styles.backgroundLoaded}` : ''}`}
        src={src}
        alt=""
        decoding="async"
        loading="eager"
        fetchPriority="high"
        style={{ objectPosition: backgroundPosition }}
        onLoad={markLoaded}
        onError={markLoaded}
      />
      <span className={styles.overlay} aria-hidden="true" />
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 id={headingId}>{title}</h1>
          <p>{description}</p>
          <ContactPopupButton className="btn">
            {cta} <CtaArrowIcon />
          </ContactPopupButton>
        </div>
      </div>
    </section>
  );
}
