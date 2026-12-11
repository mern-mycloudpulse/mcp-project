import { notFound } from 'next/navigation';
import { ServiceHero } from '@/components/ServiceHero';
import { lifeAlbumPath, lifeAtPage } from '@/data/about/lifeAtPage';
import photoCounts from '@/data/about/lifeAlbumPhotoCounts.json';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { LifeAlbumGallery } from './LifeAlbumGallery';

type AlbumParams = { year: string; album: string };
type PageProps = { params: Promise<AlbumParams> };

export const dynamicParams = false;

export function generateStaticParams(): AlbumParams[] {
  return lifeAtPage.events.items.map(({ year, album }) => ({ year: String(year), album }));
}

function getAlbum({ year, album }: AlbumParams) {
  const event = lifeAtPage.events.items.find(
    (item) => String(item.year) === year && item.album === album,
  );
  if (!event) notFound();

  const key = `${year}/${album}` as keyof typeof photoCounts;
  const count = photoCounts[key];
  if (!count) notFound();

  return { event, count, imageDir: `/images/${lifeAtPage.slug}/albums/${key}` };
}

export async function generateMetadata({ params }: PageProps) {
  const { event, imageDir } = getAlbum(await params);
  return pageMetadata(
    `${event.title} Photo Gallery`,
    `Browse photos from ${event.title} at MyCloudPulse.`,
    lifeAlbumPath(event),
    `${imageDir}/banner.webp`,
  );
}

export default async function Page({ params }: PageProps) {
  const { event, count, imageDir } = getAlbum(await params);
  const overview = `/${lifeAtPage.slug}`;
  const banner = `${imageDir}/banner.webp`;

  return (
    <div className="ab-page life">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: lifeAtPage.navLabel, path: overview },
          { name: event.title, path: lifeAlbumPath(event) },
        ])}
      />
      <ServiceHero
        className="ab-svc-hero"
        headingId="album-title"
        eyebrow="Life at MyCloudPulse"
        title={event.title}
        backgroundImage={banner}
        posterImage={banner}
        overlayGradient="linear-gradient(90deg, rgba(8, 22, 43, 0.78) 0%, rgba(8, 22, 43, 0.52) 48%, rgba(8, 22, 43, 0.12) 100%)"
      />
      <LifeAlbumGallery title={event.title} count={count} imageDir={imageDir} />
    </div>
  );
}
