import type { MetadataRoute } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL } from '@/data/company';
import { lifeAlbumPath, lifeAtPage } from '@/data/about/lifeAtPage';
import { pageLegacyRedirects } from '@/data/pageLegacyRedirects';
import { portfolioProducts } from '@/data/portfolio/portfolio';
import { servicePages } from '@/data/services/servicePages';

const EXCLUDED_PATH_PREFIXES = ['/test', '/api', '/cpadmin'];
const EXCLUDED_ROUTES = new Set([
  ...pageLegacyRedirects.map(({ source }) => source),
  '/digital/off-page-seo', // Route-level redirect
  '/thank-you', // Form confirmation
]);

function hasPageFile(dir: string): boolean {
  return ['page.tsx', 'page.ts', 'page.jsx', 'page.js'].some((name) =>
    fs.existsSync(path.join(dir, name)),
  );
}

function collectStaticRoutes(dir: string, segments: string[] = []): string[] {
  const routes: string[] = [];

  if (hasPageFile(dir)) {
    const route = segments.length === 0 ? '/' : `/${segments.join('/')}`;
    routes.push(route);
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('_') || entry.name === 'api') continue;

    const isRouteGroup = entry.name.startsWith('(') && entry.name.endsWith(')');
    const isDynamic = entry.name.startsWith('[') && entry.name.endsWith(']');
    if (isDynamic) continue;

    const nextSegments = isRouteGroup ? segments : [...segments, entry.name];
    const nextPath = nextSegments.length === 0 ? '/' : `/${nextSegments.join('/')}`;
    if (EXCLUDED_PATH_PREFIXES.some((prefix) => nextPath === prefix || nextPath.startsWith(`${prefix}/`))) {
      continue;
    }

    routes.push(...collectStaticRoutes(path.join(dir, entry.name), nextSegments));
  }

  return routes;
}

function routePriority(pathname: string): number {
  if (pathname === '/') {
    return 1;
  }
  if (
    pathname === '/about' ||
    pathname === '/services' ||
    pathname === '/industries' ||
    pathname === '/portfolio' ||
    pathname === '/contact' ||
    pathname === '/digital' ||
    pathname === '/ai-development'
  ) {
    return 0.9;
  }
  if (
    pathname.startsWith('/digital/') ||
    pathname.startsWith('/portfolio/') ||
    pathname.includes('development') ||
    pathname.includes('services')
  ) {
    return 0.8;
  }
  if (pathname.startsWith('/blog')) {
    return 0.7;
  }
  return 0.6;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const appDir = path.join(process.cwd(), 'src', 'app');
  const staticRoutes = collectStaticRoutes(appDir);

  const dynamicRoutes = [
    ...lifeAtPage.events.items.map(lifeAlbumPath),
    ...portfolioProducts.map((product) => `/portfolio/${product.slug}`),
    ...servicePages.map((page) => `/${page.slug}`),
  ];

  const uniqueRoutes = Array.from(new Set([...staticRoutes, ...dynamicRoutes]))
    .filter((route) => !EXCLUDED_ROUTES.has(route))
    .sort((a, b) => {
      if (a === '/') return -1;
      if (b === '/') return 1;
      return a.localeCompare(b);
    });

  return uniqueRoutes.map((pathname) => ({
    url: pathname === '/' ? SITE_URL : `${SITE_URL}${pathname}`,
    lastModified: '2026-09-17T13:03:49+05:30',
    priority: routePriority(pathname),
  }));
}
