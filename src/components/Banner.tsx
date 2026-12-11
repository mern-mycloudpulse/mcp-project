import { SiteLink } from '@/components/SiteLink';
import Image from 'next/image';

type Crumb = { label: string; href?: string };

const BANNER_IMAGE = '/images/page-banner.webp';

export function Banner({ title, text, crumbs }: { title: string; text: string; crumbs: Crumb[] }) {
  return (
    <section className="banner">
      <link rel="preload" as="image" href={BANNER_IMAGE} fetchPriority="high" />
      <Image
        src={BANNER_IMAGE}
        alt=""
        fill
        priority
        fetchPriority="high"
        unoptimized
        decoding="async"
        sizes="100vw"
        className="banner-img"
      />
      <div className="hero-mask" />
      <div className="wrap">
        <div className="crumbs">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {c.href ? <SiteLink href={c.href}>{c.label}</SiteLink> : c.label}
              {i < crumbs.length - 1 ? ' / ' : ''}
            </span>
          ))}
        </div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
