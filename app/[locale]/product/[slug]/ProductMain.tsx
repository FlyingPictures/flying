"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { CATALOG_FLIGHTS } from "@/lib/package-catalog";
import type { ProductTranslation } from "@/types/product";
import { TRIPADVISOR_RATING, TRIPADVISOR_REVIEW_COUNT } from "@/lib/tripadvisor-reviews";
import { PackagePrices } from "@/components/booking/package-prices";
import { ReservationLink } from "@/components/booking/reservation-link";
import { WhatsAppMenu, ContactMenuLabel } from "@/components/booking/whatsapp-menu";
import { Button } from "@/components/ui/button";
import { BOOKING_URLS, PRODUCT_PRICING, getInquiryMessage, getPriceDisplay, getProductName, type ProductSlug } from "@/lib/commercial-config";
import { ProductGallery } from "./ProductGallery";

function ProductNavigation({ slug }: { slug: ProductSlug }) {
  const locale = useLocale();
  const t = useTranslations("product.navigation");
  const index = CATALOG_FLIGHTS.findIndex(id => id === slug);
  const next = CATALOG_FLIGHTS[(index + 1) % CATALOG_FLIGHTS.length];
  const linkStyle = "group inline-flex min-h-11 items-center justify-center gap-1 rounded-full px-1.5 transition-colors hover:bg-secondary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary min-[350px]:gap-1.5 min-[350px]:px-2.5 sm:gap-2 sm:px-4";

  return (
    <nav aria-label={t("label")} className="mb-3 flex items-center justify-between gap-1 text-xs font-semibold text-secondary min-[375px]:text-[13px] sm:mb-5 sm:text-sm">
      <Link href="/flight-experiences#flight-options" className={`${linkStyle} border border-secondary/15`}>
        <ArrowLeft size={17} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5" />
        {t("all")}
      </Link>
      <Link href={`/product/${next}`} className={`${linkStyle} bg-secondary/[.055]`}>
        {t("next")}
        <span className="sr-only sm:not-sr-only sm:border-l sm:border-current/20 sm:pl-2 sm:font-normal">{getProductName(next, locale)}</span>
        <ArrowRight size={17} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
      </Link>
    </nav>
  );
}

export default function ProductMain({ slug, data }: { slug: ProductSlug; data: ProductTranslation }) {
  const locale = useLocale();
  const t = useTranslations("flightExperiences.cards");
  const price = getPriceDisplay(PRODUCT_PRICING[slug], locale);

  return (
    <section className="site-frame max-lg:max-w-[calc(100%-2rem)] pt-33 lg:pt-43">
      <ProductNavigation slug={slug} />
      <div className="grid min-w-0 gap-4 lg:grid-cols-[1.3fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(2rem,4vw,4rem)]">
        <div className="space-y-2 lg:col-start-2">
          <h1 className="product-title hero-enter text-balance">{getProductName(slug, locale)}</h1>
          <p className="hero-enter hero-follow text-pretty text-sm leading-relaxed text-muted-foreground">{data.hero.subtitle}</p>
        </div>
        <ProductGallery key={slug} slug={slug} subtitle={data.hero.subtitle} />
        <div className="flex min-w-0 flex-col items-start gap-5 lg:col-start-2">
          <div className="hero-enter hero-follow order-2 lg:order-none">
            <h2 className="text-left font-inter text-lg font-bold tracking-normal">{data.description.title}</h2>
            <p className="product-body mt-2">{data.description.paragraph}</p>
          </div>
          <div data-cta-location="product_detail" id={`booking-options-${slug}`} className="w-full space-y-4 rounded-2xl bg-secondary/[.045] p-4 sm:p-5">
            {PRODUCT_PRICING[slug]?.model === "customQuote" ? (
              <div>
                <p className="text-sm font-medium text-secondary/75">{price.unitLabel}</p>
                <strong className="text-xl text-secondary">{price.headline}</strong>
              </div>
            ) : <PackagePrices rows={price.rows} />}
            {price.note && <p className="text-xs text-muted-foreground">{price.note}</p>}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button asChild><ReservationLink slug={slug} locale={locale} location="product_detail" /></Button>
              {BOOKING_URLS[slug] && <WhatsAppMenu message={getInquiryMessage(slug, locale)} packageId={slug} location="product_detail">
                <button type="button" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"><ContactMenuLabel /></button>
              </WhatsAppMenu>}
            </div>
          </div>
          <span className="order-3 text-sm text-muted-foreground">★ {TRIPADVISOR_RATING} · {t("tripadvisorReviews", { count: TRIPADVISOR_REVIEW_COUNT })}</span>
        </div>
      </div>
    </section>
  );
}
