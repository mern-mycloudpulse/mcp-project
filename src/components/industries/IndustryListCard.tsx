'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { useCallback, useState } from 'react';
import { MenuIcon } from '@/components/MenuIcon';
import styles from './IndustriesPage.module.scss';

type IndustryListCardProps = {
  name: string;
  description: string;
  image: string;
  icon: string;
  href: string;
  cta: string;
  priority?: boolean;
};

function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (href.startsWith('#')) return <a className={className} href={href}>{children}</a>;
  return <Link className={className} href={href}>{children}</Link>;
}

export function IndustryListCard({
  name,
  description,
  image,
  icon,
  href,
  cta,
  priority = false,
}: IndustryListCardProps) {
  const [loaded, setLoaded] = useState(false);

  const markLoaded = useCallback(() => setLoaded(true), []);

  // Cached / preloaded images can finish before onLoad attaches.
  const handleRef = useCallback(
    (node: HTMLImageElement | null) => {
      if (!node) return;
      if (node.complete && node.naturalWidth > 0) markLoaded();
    },
    [markLoaded],
  );

  return (
    <article className={`${styles.industryCard} ${loaded ? styles.industryCardReady : styles.industryCardLoading}`}>
      <span className={styles.industryImageLoader} aria-hidden="true">
        <span className={styles.industryImageSpinner} />
      </span>
      <Image
        className={`${styles.industryImage} ${loaded ? styles.industryImageLoaded : ''}`}
        src={image}
        alt=""
        fill
        sizes="(max-width: 620px) 92vw, (max-width: 980px) 46vw, 400px"
        unoptimized
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
        ref={handleRef}
        onLoad={markLoaded}
        onError={markLoaded}
      />
      <div className={styles.industryBody}>
        <span className={styles.industryIcon}><MenuIcon name={icon} /></span>
        <h3>{name}</h3>
        <p>{description}</p>
        <SmartLink className={styles.industryLink} href={href}>
          {cta} <span aria-hidden="true">→</span>
        </SmartLink>
      </div>
    </article>
  );
}
