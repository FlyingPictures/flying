'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { SITE_URL } from '@/lib/site-config';

const containerId = 'GTM-T2K2ZP9T';

export function GoogleTagManager() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (window.location.origin !== SITE_URL || !pathname || lastPath.current === pathname) return;

    window.dataLayer ??= [];
    if (!document.getElementById(containerId)) {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const script = document.createElement('script');
      script.id = containerId;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;
      document.head.appendChild(script);
    }

    // Use the same GTM trigger for the initial page and client-side navigation.
    lastPath.current = pathname;
    window.dataLayer.push({ event: 'flying_page_view' });
  }, [pathname]);

  return null;
}
