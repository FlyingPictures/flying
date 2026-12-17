import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';
import { siteImage } from './lib/site-image';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  compress: true,
  skipTrailingSlashRedirect: true,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 160,
    dangerouslyAllowSVG: false,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  async redirects() {
    // Keep existing bookmarks, installed app icons and links to the archive scans working.
    const previousImages = [
      'archive/dawn.webp', 'archive/filmografia-original.webp', 'archive/jet-news.webp',
      'archive/telcel.webp', 'archive/trayectoria-mexico.webp', 'archive/turco.webp',
      'archive/turquesa.webp', 'stories/monarch.webp', 'cameron-balloons.png',
      'flags/gb.png', 'flags/mx.png', 'reviews/google.png', 'reviews/tripadvisor.svg',
      'reviews/viator.svg', 'favicon.svg', 'favicon.ico', 'favicon-16x16.png',
      'favicon-32x32.png', 'apple-touch-icon.png', 'android-chrome-192x192.png',
      'android-chrome-512x512.png', 'file.svg', 'globe.svg', 'next.svg', 'vercel.svg', 'window.svg',
    ];
    return previousImages.map(path => ({
      source: `/${path}`,
      destination: siteImage(path === 'favicon.ico' ? 'favicon-legacy.ico' : path),
      permanent: true,
    }));
  },

  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/:locale/manifest.webmanifest',
          destination: '/manifest.webmanifest',
        },
        {
          source: '/:locale/site.webmanifest',
          destination: '/manifest.webmanifest',
        },
      ],
    };
  },

  async headers() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Link', value: '<https://res.cloudinary.com>; rel=preconnect' },
        ],
      },
    ];
  },

  experimental: {
    optimizePackageImports: ['lucide-react', '@phosphor-icons/react'],
  },
};

export default withNextIntl(nextConfig);
