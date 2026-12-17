import { MetadataRoute } from 'next';
import { siteImage } from '@/lib/site-image';

const SITE_NAME = 'Flying Pictures México';
const SITE_DESCRIPTION = {
  es: 'Experimenta Teotihuacán desde el cielo con vuelos en globo aerostático',
  en: 'Experience Teotihuacán from the sky with hot air balloon flights',
};

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: 'Flying Pictures',
    description: SITE_DESCRIPTION.en,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    orientation: 'portrait-primary',
    icons: [
      {
        src: siteImage('favicon-16x16.png'),
        sizes: '16x16',
        type: 'image/png',
      },
      {
        src: siteImage('favicon-32x32.png'),
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: siteImage('android-chrome-192x192.png'),
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: siteImage('android-chrome-512x512.png'),
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    categories: ['travel', 'tourism', 'adventure'],
    lang: 'en',
    dir: 'ltr',
    scope: '/',
  };
}
