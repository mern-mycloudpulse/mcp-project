import Image, { type ImageProps } from 'next/image';

export const INDUSTRY_IMAGE_PLACEHOLDER = '/images/industries/image-placeholder.svg';

export function industryImageSrc(image?: ImageProps['src']): ImageProps['src'] {
  return image || INDUSTRY_IMAGE_PLACEHOLDER;
}

function isPlaceholderSrc(src: ImageProps['src']) {
  return src === INDUSTRY_IMAGE_PLACEHOLDER || (typeof src === 'string' && src.endsWith('/image-placeholder.svg'));
}

type IndustryImageProps = Omit<ImageProps, 'src' | 'alt'> & {
  src?: ImageProps['src'];
  alt?: string;
};

/**
 * Industry artwork is pre-compressed WebP (under 100KB). Skip Next.js re-encoding
 * so quality stays intact while lazy/priority loading still controls speed.
 */
export function IndustryImage({ src, alt, unoptimized = true, ...props }: IndustryImageProps) {
  const resolved = industryImageSrc(src);
  const placeholder = isPlaceholderSrc(resolved);
  return (
    <Image
      {...props}
      src={resolved}
      alt={placeholder ? 'Image placeholder — artwork coming soon' : (alt ?? '')}
      unoptimized={unoptimized || placeholder}
    />
  );
}
