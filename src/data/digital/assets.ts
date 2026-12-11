/** Public asset roots for Explore MyCloudPulse Digital pages (`public/images/digital/<slug>/`). */

export type DigitalPageAssets = {
  hero: string;
  intro: string;
  closing: string;
};

export function digitalSlugFromPath(path: string): string {
  if (path === '/digital' || path === '') return 'landing';
  return path.replace(/^\/digital\/?/, '').replace(/\/$/, '') || 'landing';
}

/** Shared CTA artwork for all Explore MyCloudPulse Digital category pages. */
export const digitalCategoryClosingImage = '/images/digital/category/digital-category.webp';

export function digitalPageAssets(path: string): DigitalPageAssets {
  const slug = digitalSlugFromPath(path);
  return {
    hero: `/images/digital/${slug}/hero.webp`,
    intro: `/images/digital/${slug}/intro.webp`,
    closing: digitalCategoryClosingImage,
  };
}

export const digitalMenuFeaturedImage = '/images/digital/menu/featured.webp';
