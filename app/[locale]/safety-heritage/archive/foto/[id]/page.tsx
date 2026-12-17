import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SlideshowLink } from "../../archive-gallery";
import { albumForPiece, archiveCover, archiveGallery, archivePath, archiveRecordPath } from "@/lib/archive-index";
import { CloudinaryPhoto } from "@/components/CloudinaryPhoto";
import { localizedUrl, SITE_NAME } from "@/lib/site-config";
import { StructuredData } from "@/lib/structured-data";
import styles from "./record.module.css";

type Props = { params: Promise<{ locale: string; id: string }> };
const records = [archiveCover, ...archiveGallery];
export const dynamicParams = false;
export function generateStaticParams() {
  return records.map(({ id }) => ({ id }));
}

async function resolveRecord({ params }: Props) {
  const { locale, id } = await params;
  if (locale !== "es" && locale !== "en") notFound();
  const piece = records.find(item => item.id === id);
  if (!piece) notFound();
  return { piece, locale, url: localizedUrl(locale, archiveRecordPath(id)) } as const;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { piece, locale, url } = await resolveRecord(props);
  const title = piece.title[locale];
  const description = piece.description[locale];
  const path = archiveRecordPath(piece.id);
  const images = [{ url: piece.image, alt: piece.imageAlt[locale] }];
  return {
    title, description,
    alternates: { canonical: url, languages: { es: localizedUrl("es", path), en: localizedUrl("en", path), "x-default": localizedUrl("es", path) } },
    openGraph: { title, description, url, images, siteName: SITE_NAME, type: "article", locale: locale === "es" ? "es_MX" : "en_US" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ArchiveRecord(props: Props) {
  const { piece, locale, url } = await resolveRecord(props);
  const es = locale === "es";
  const collection = localizedUrl(locale, archivePath);
  const album = albumForPiece(piece.id);
  const archiveUrl = `/${locale}${archivePath}`;
  const albumUrl = `${archiveUrl}#album-${album.id}`;
  const openLabel = es ? "Ver en galería" : "View in slideshow";
  const publicId = piece.image.split("/image/upload/")[1];
  return <article className={styles.record}>
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "ItemPage", "@id": url, url, inLanguage: locale,
      name: piece.title[locale], description: piece.description[locale], isPartOf: { "@id": collection },
      mainEntity: { "@type": "ImageObject", "@id": `${url}#image`, contentUrl: piece.image, name: piece.title[locale],
        caption: piece.imageAlt[locale], description: piece.description[locale], creditText: piece.imageCredit[locale],
        citation: piece.sources.map(source => source.url) },
    }}/>
    <a className={styles.back} href={albumUrl}><ArrowLeft size={16}/> {es ? "Volver al archivo" : "Back to the archive"}</a>
    <div className={styles.spread}>
      <figure>
        <SlideshowLink album={album} locale={locale} initial={album.pieces.indexOf(piece)} archiveUrl={archiveUrl}
          href={albumUrl} className={styles.image} label={openLabel}>
          <CloudinaryPhoto publicId={publicId} alt={piece.imageAlt[locale]} fill priority sizes="(max-width: 760px) 94vw, 57vw"/>
          <span className={styles.openLabel}>{openLabel}</span>
        </SlideshowLink>
        <figcaption>{piece.imageCredit[locale]}</figcaption>
      </figure>
      <header>
        <p className={styles.meta}>{piece.meta[locale]}</p>
        <h1>{piece.title[locale]}</h1>
        <p>{piece.description[locale]}</p>
        {piece.sources.filter(source => source.url !== piece.image).map(source =>
          <a key={source.url} href={source.url}>{source.label} <ArrowUpRight size={15}/></a>)}
      </header>
    </div>
  </article>;
}
