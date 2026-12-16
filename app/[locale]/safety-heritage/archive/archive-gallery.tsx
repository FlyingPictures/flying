"use client";

import Image from "next/image";
import { Images } from "lucide-react";
import type { ReactNode } from "react";
import { PhotoSlideshowLink } from "../photo-slideshow";
import { galleryPhotoLoader } from "@/components/GalleryPhoto";
import type { archiveAlbums } from "@/lib/archive-index";
import archive from "./archive.module.css";
import styles from "./archive-gallery.module.css";

type Locale = "es" | "en";
type Album = (typeof archiveAlbums)[number];
type Exhibit = Album["pieces"][number];
type Props = { album: Album; locale: Locale; initial: number; archiveUrl: string };

export function SlideshowLink({ album, locale, archiveUrl, ...props }: Props & {
  href: string; className?: string; label: string; children: ReactNode;
}) {
  const photos = album.pieces.map(piece => ({
    image: piece.image, title: piece.title[locale], alt: piece.imageAlt[locale],
    meta: piece.meta[locale], description: piece.description[locale], credit: piece.imageCredit[locale],
    href: `${archiveUrl}/foto/${piece.id}`, sources: piece.sources.filter(source => source.url !== piece.image),
  }));
  return <PhotoSlideshowLink {...props} photos={photos} title={album.title[locale]} locale={locale}/>;
}

export function ArchiveGallery({ albums, locale, archiveUrl }: {
  albums: Album[]; locale: Locale; archiveUrl: string;
}) {
  const es = locale === "es";
  return <div className={archive.gallery}>{albums.map(album => {
    const cover: Exhibit = album.pieces[0];
    const title = album.title[locale];
    return <article key={album.id} id={`album-${album.id}`} className={archive.card}>
      <SlideshowLink album={album} locale={locale} initial={0} archiveUrl={archiveUrl}
        href={`${archiveUrl}/foto/${cover.id}`} label={`${es ? "Abrir álbum" : "Open album"} · ${title}`}>
        <div className={archive.photo} data-document={"documentScan" in cover || undefined}>
          <Image loader={galleryPhotoLoader} src={cover.image} alt={cover.imageAlt[locale]} width={960} height={720}
            className={cover.id === "primer-festival-leon" ? "object-[50%_30%]" : undefined}
            sizes={album === albums[0] ? "(max-width: 608px) 92vw, 46vw" : "(max-width: 992px) 44vw, 23vw"}/>
          <span className={archive.expand}><Images aria-hidden="true" size={18}/></span>
        </div>
        <h3>{title}</h3>
      </SlideshowLink>
      <details className={styles.records}>
        <summary>{album.pieces.length} {es ? "fichas" : "records"}</summary>
        <ul>{album.pieces.map(piece => <li key={piece.id} id={piece.id === "sean-byrne" ? undefined : piece.id}>
          <a href={`${archiveUrl}/foto/${piece.id}`}>{piece.title[locale]}</a>
        </li>)}</ul>
      </details>
    </article>;
  })}</div>;
}
