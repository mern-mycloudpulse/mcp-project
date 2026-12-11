import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';
import path from 'node:path';
import { imageLegacyRedirects } from './src/data/imageLegacyRedirects';
import { pageLegacyRedirects } from './src/data/pageLegacyRedirects';

const YEAR_SECONDS = 60 * 60 * 24 * 365;
const staticAssetCache = `public, max-age=${YEAR_SECONDS}, stale-while-revalidate=${YEAR_SECONDS}`;

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  experimental: {
    // Preserve stylesheet import order across routes when bundling CSS.
    cssChunking: 'strict',
  },
  async redirects() {
    return [...pageLegacyRedirects, ...imageLegacyRedirects];
  },
  async rewrites() {
    return [
      // Common typo / short path — canonical file is /robots.txt
      { source: '/robot.txt', destination: '/robots.txt' },
      // Old career submit path → simple /api/career
      { source: '/api/careers/applications', destination: '/api/career' },
    ];
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: staticAssetCache }],
      },
      {
        source: '/favicon.png',
        headers: [{ key: 'Cache-Control', value: staticAssetCache }],
      },
      {
        source: '/favicon.ico',
        headers: [{ key: 'Cache-Control', value: staticAssetCache }],
      },
      ...(process.env.NODE_ENV === 'production'
        ? [{
            // Production assets are fingerprinted. Development chunks can reuse their URLs.
            source: '/_next/static/:path*',
            headers: [{ key: 'Cache-Control', value: `public, max-age=${YEAR_SECONDS}, immutable` }],
          }]
        : []),
    ];
  },
  images: {
    qualities: [60, 75, 92, 100],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mycloudpulse.com',
        pathname: '/assets/**',
      },
      {
        protocol: 'https',
        hostname: 'mycloudpulse.com',
        pathname: '/blog/wp-content/uploads/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        pathname: '/blog/wp-content/uploads/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        pathname: '/blog/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
  sassOptions: {
    // sass-loader still uses the legacy JS API. Without this, Dart Sass emits a
    // Warning webpack cannot serialize, so the production cache skips every SCSS module.
    silenceDeprecations: ['legacy-js-api'],
    includePaths: [path.join(__dirname, 'src/styles')],
    additionalData: (content: string, loaderContext: { resourcePath: string }) => {
      const file = loaderContext.resourcePath.replace(/\\/g, '/');
      if (file.endsWith('/styles/_variables.scss') || file.endsWith('/styles/variables.scss')) {
        return content;
      }
      return `@use "variables" as *;\n${content}`;
    },
  },
};

export default function config(phase: string): NextConfig {
  return phase === PHASE_DEVELOPMENT_SERVER
    ? { ...nextConfig, distDir: '.next-dev' }
    : nextConfig;
}
