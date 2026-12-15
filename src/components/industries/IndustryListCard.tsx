import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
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
  return (
    <article className={`${styles.industryCard} ${styles.industryCardReady}`}>
      <Image
        className={`${styles.industryImage} ${styles.industryImageLoaded}`}
        src={image}
        alt=""
        fill
        sizes="(max-width: 620px) 92vw, (max-width: 980px) 46vw, 400px"
        unoptimized
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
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
