import { LazyImage } from '@/components/LazyImage';

export function AboutPhoto({
  src,
  alt,
  priority = false,
  sizes = '(max-width: 760px) 90vw, 50vw',
}: { src: string; alt: string; priority?: boolean; sizes?: string }) {
  return (
    <LazyImage
      key={src}
      className="av2-photo"
      src={src}
      alt={alt}
      sizes={sizes}
      eager={priority}
    />
  );
}
