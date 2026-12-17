import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site-config';
import { archiveCover, archiveGallery, archiveRecordPath } from '@/lib/archive-index';
import { PRODUCTS } from '@/types/product';

// Rutas estáticas de la aplicación
const staticRoutes = [
  '',
  '/contact',
  '/flight-experiences',
  '/plan-your-visit',
  '/safety-heritage',
  '/safety-heritage/archive',
  '/legal/terms',
  '/legal/privacy',
  '/legal/cancellation',
  ...PRODUCTS.map((slug) => `/product/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];

  // Generar entradas para cada idioma y ruta
  routing.locales.forEach((locale) => {
    staticRoutes.forEach((route) => {
      const url = `${SITE_URL}/${locale}${route}`;
      const alternateUrls = routing.locales.map((altLocale) => ({
        hreflang: altLocale,
        url: `${SITE_URL}/${altLocale}${route}`,
      }));

      routes.push({
        url,
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1.0 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            alternateUrls.map((alt) => [alt.hreflang, alt.url])
          ),
        },
      });
    });
  });

  for (const piece of [archiveCover, ...archiveGallery]) {
    const path = archiveRecordPath(piece.id);
    const languages = Object.fromEntries(routing.locales.map(locale => [locale, `${SITE_URL}/${locale}${path}`]));
    for (const locale of routing.locales) {
      routes.push({ url: languages[locale], images: [piece.image], alternates: { languages } });
    }
  }

  return routes;
}
