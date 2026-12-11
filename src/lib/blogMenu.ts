/** Live Resources mega-menu posts from the WordPress blog. */

import http from 'node:http';
import https from 'node:https';
import { SITE_URL } from '@/data/company';

export type BlogMenuPost = {
  id: number;
  title: string;
  href: string;
  image?: string;
  imageAlt?: string;
};

export type BlogMenuFeatured = {
  eyebrow: string;
  title: string;
  href: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
};

export type BlogMenuPayload = {
  featured: BlogMenuFeatured | null;
  recent: BlogMenuPost[];
};

type WpRendered = { rendered?: string };
type WpMedia = { source_url?: string; alt_text?: string };
type WpPost = {
  id: number;
  slug?: string;
  link?: string;
  sticky?: boolean;
  title?: WpRendered;
  _embedded?: { 'wp:featuredmedia'?: WpMedia[] };
};

const DEFAULT_API_BASE = 'http://localhost/blog';
/** Same-host Apache/WordPress on Webuzo — avoid Cloudflare hairpin. */
const PRODUCTION_LOOPBACK_API_BASE = 'http://127.0.0.1/blog';
const FETCH_TIMEOUT_MS = 8000;
const EMPTY_MENU: BlogMenuPayload = { featured: null, recent: [] };

function decodeHtml(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'");
}

function stripTags(value: string): string {
  return decodeHtml(value.replace(/<[^>]+>/g, '')).trim();
}

function isLoopbackHostname(hostname: string): boolean {
  return hostname === '127.0.0.1' || hostname === 'localhost' || hostname === '::1';
}

/** Public site hostname for Apache name-based vhosts when fetching via loopback IP. */
function getWordPressFetchHost(apiBase: string): string | undefined {
  const fromEnv = (process.env.WORDPRESS_API_HOST || '').trim();
  if (fromEnv) return fromEnv;
  try {
    const api = new URL(apiBase);
    if (!isLoopbackHostname(api.hostname)) return undefined;
    return new URL(SITE_URL).hostname;
  } catch {
    return undefined;
  }
}

function toPublicSiteUrl(url: string): string {
  if (!url) return url;
  try {
    const parsed = new URL(url);
    if (!isLoopbackHostname(parsed.hostname)) return url;
    const site = new URL(SITE_URL);
    parsed.protocol = site.protocol;
    parsed.hostname = site.hostname;
    parsed.port = site.port;
    return parsed.toString();
  } catch {
    return url;
  }
}

function normalizePublicUrl(url: string, apiBase: string): string {
  if (!url) return url;
  try {
    const api = new URL(apiBase);
    const parsed = new URL(url);
    if (
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') &&
      parsed.protocol === 'https:'
    ) {
      parsed.protocol = 'http:';
    }
    if (!parsed.port && api.port) {
      parsed.port = api.port;
    }
    const normalized = parsed.toString();
    // Never expose loopback media URLs to the browser.
    if (isLoopbackHostname(parsed.hostname) && process.env.NODE_ENV === 'production') {
      return toPublicSiteUrl(normalized);
    }
    return normalized;
  } catch {
    return url;
  }
}

/** Prefer `/blog/{slug}/` even when WP returns plain `?p=` permalinks. */
function postHref(post: WpPost, apiBase: string): string {
  const slug = (post.slug || '').replace(/^\/+|\/+$/g, '');
  if (slug) {
    return `/blog/${slug}/`;
  }
  return normalizePublicUrl(post.link ?? '', apiBase);
}

function mapPost(post: WpPost, apiBase: string): BlogMenuPost {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  const title = stripTags(post.title?.rendered ?? '');
  return {
    id: post.id,
    title,
    href: postHref(post, apiBase),
    image: media?.source_url ? normalizePublicUrl(media.source_url, apiBase) : undefined,
    imageAlt: media?.alt_text ? stripTags(media.alt_text) : title,
  };
}

function buildPostsUrl(apiBase: string, query: string): string {
  const base = apiBase.replace(/\/$/, '');
  const params = query.startsWith('&') || query.startsWith('?') ? query.replace(/^[?&]/, '') : query;
  return `${base}/?rest_route=/wp/v2/posts&${params}`;
}

function buildThemeMenuUrl(apiBase: string): string {
  return `${apiBase.replace(/\/$/, '')}/?cloudpulse_blog_menu=1`;
}

function isBlogMenuPayload(value: unknown): value is BlogMenuPayload {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return Array.isArray(record.recent);
}

function normalizeMenuPayload(payload: BlogMenuPayload, apiBase: string): BlogMenuPayload {
  const recent = (payload.recent ?? []).slice(0, 6).map((post) => ({
    id: Number(post.id) || 0,
    title: String(post.title ?? ''),
    href: String(post.href ?? ''),
    image: post.image ? normalizePublicUrl(String(post.image), apiBase) : undefined,
    imageAlt: post.imageAlt ? String(post.imageAlt) : undefined,
  }));

  const featured = payload.featured
    ? {
        eyebrow: String(payload.featured.eyebrow ?? 'Featured Insight'),
        title: String(payload.featured.title ?? ''),
        href: String(payload.featured.href ?? '/blog'),
        linkLabel: String(payload.featured.linkLabel ?? 'Read Full Article'),
        image: payload.featured.image
          ? normalizePublicUrl(String(payload.featured.image), apiBase)
          : '',
        imageAlt: String(payload.featured.imageAlt ?? payload.featured.title ?? ''),
      }
    : null;

  return { featured, recent };
}

/**
 * Node fetch forbids overriding Host. Use http(s).request so loopback +
 * name-based Apache vhosts (Host: mycloudpulse.com) work on Webuzo.
 */
function fetchJsonWithHost(urlString: string, hostHeader?: string): Promise<unknown> {
  return new Promise((resolve, reject) => {
    let url: URL;
    try {
      url = new URL(urlString);
    } catch (error) {
      reject(error);
      return;
    }

    const useHttps = url.protocol === 'https:';
    const lib = useHttps ? https : http;
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'User-Agent': 'MyCloudPulseBlogMenu/1.0',
    };
    if (hostHeader) {
      headers.Host = hostHeader;
    }

    const req = lib.request(
      {
        hostname: url.hostname,
        port: url.port || (useHttps ? 443 : 80),
        path: `${url.pathname}${url.search}`,
        method: 'GET',
        headers,
        timeout: FETCH_TIMEOUT_MS,
        ...(useHttps ? { rejectUnauthorized: false } : {}),
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () => {
          const body = Buffer.concat(chunks).toString('utf8');
          const status = res.statusCode ?? 0;
          if (status < 200 || status >= 300) {
            reject(new Error(`Request failed (${status}) for ${urlString}`));
            return;
          }
          try {
            resolve(JSON.parse(body) as unknown);
          } catch (error) {
            reject(error instanceof Error ? error : new Error('Invalid JSON from WordPress'));
          }
        });
      },
    );

    req.on('timeout', () => {
      req.destroy(new Error(`Request timed out for ${urlString}`));
    });
    req.on('error', reject);
    req.end();
  });
}

async function fetchJson(url: string, apiBase: string): Promise<unknown> {
  const hostHeader = getWordPressFetchHost(apiBase);
  // Always use Node http when a Host override is needed; fetch() cannot set Host.
  if (hostHeader) {
    return fetchJsonWithHost(url, hostHeader);
  }

  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'MyCloudPulseBlogMenu/1.0',
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    next: { revalidate: 60 },
  });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`);
  }
  return response.json();
}

async function fetchWpPosts(apiBase: string, query: string): Promise<WpPost[]> {
  const data = await fetchJson(buildPostsUrl(apiBase, query), apiBase);
  return Array.isArray(data) ? (data as WpPost[]) : [];
}

async function fetchThemeBlogMenu(apiBase: string): Promise<BlogMenuPayload> {
  const data = await fetchJson(buildThemeMenuUrl(apiBase), apiBase);
  if (!isBlogMenuPayload(data)) {
    throw new Error('Theme blog menu payload was invalid');
  }
  return normalizeMenuPayload(data, apiBase);
}

async function fetchRestBlogMenu(apiBase: string): Promise<BlogMenuPayload> {
  const sticky = await fetchWpPosts(apiBase, 'sticky=true&per_page=1&_embed=1&status=publish');
  const latestPool = await fetchWpPosts(
    apiBase,
    'per_page=8&_embed=1&status=publish&orderby=date&order=desc',
  );

  const featuredPost = sticky[0] ?? latestPool[0] ?? null;
  const featured = featuredPost
    ? (() => {
        const mapped = mapPost(featuredPost, apiBase);
        const isSticky = Boolean(featuredPost.sticky) || sticky.some((post) => post.id === featuredPost.id);
        return {
          eyebrow: isSticky ? 'Featured Insight' : 'Latest Feature',
          title: mapped.title,
          href: mapped.href,
          linkLabel: 'Read Full Article',
          image: mapped.image ?? '',
          imageAlt: mapped.imageAlt ?? mapped.title,
        } satisfies BlogMenuFeatured;
      })()
    : null;

  const featuredId = featuredPost?.id;
  const recent = latestPool
    .filter((post) => post.id !== featuredId)
    .slice(0, 6)
    .map((post) => mapPost(post, apiBase));

  return { featured, recent };
}

export function getWordPressApiBase(): string {
  const fromEnv = (process.env.WORDPRESS_API_BASE || process.env.BLOG_API_BASE || '').trim();
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  // Production: hit local Apache/WordPress, not https://mycloudpulse.com (Cloudflare hairpin → 502).
  if (process.env.NODE_ENV === 'production') {
    return PRODUCTION_LOOPBACK_API_BASE;
  }
  return DEFAULT_API_BASE;
}

/**
 * Prefer the theme JSON endpoint (bypasses WP REST lockdown plugins),
 * then fall back to the core posts REST routes for local/dev.
 * Never throws — callers always get JSON-safe empty posts on failure.
 */
export async function fetchBlogMenu(apiBase = getWordPressApiBase()): Promise<BlogMenuPayload> {
  try {
    return await fetchThemeBlogMenu(apiBase);
  } catch (themeError) {
    // Production REST is typically locked (miniOrange); skip the extra timeout.
    if (process.env.NODE_ENV === 'production') {
      console.error('[blogMenu] theme endpoint failed; returning empty menu', themeError);
      return EMPTY_MENU;
    }
    try {
      return await fetchRestBlogMenu(apiBase);
    } catch (restError) {
      console.error('[blogMenu] theme and REST failed; returning empty menu', themeError, restError);
      return EMPTY_MENU;
    }
  }
}
