import type { Metadata } from "next";
import { SITE_LOGO_URL, SITE_URL } from "@/lib/site-config";
import { siteImage } from "@/lib/site-image";
import { getLocale } from "next-intl/server";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: { url: SITE_LOGO_URL, type: "image/svg+xml" }, apple: siteImage("apple-touch-icon.png") },
  metadataBase: new URL(SITE_URL),
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={await getLocale()} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
