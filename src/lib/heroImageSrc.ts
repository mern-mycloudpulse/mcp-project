/**
 * Services (and related) WebPs are already compressed originals.
 * Always return the source path — never rewrite to a heavier `.hq.webp` sibling.
 */
export function heroImageSrc(src?: string | null): string {
  if (!src) return '';
  return src;
}
