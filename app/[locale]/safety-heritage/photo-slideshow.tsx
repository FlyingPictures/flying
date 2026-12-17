"use client";

import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { GalleryPhoto, galleryThumbnail } from "@/components/GalleryPhoto";
import viewer from "./archive/video-viewer.module.css";
import styles from "./archive/archive-gallery.module.css";

export type SlideshowPhoto = {
  image: string;
  title: string;
  alt: string;
  meta?: string;
  description?: string;
  credit?: string;
  href?: string;
  sources?: readonly { label: string; url: string }[];
};
type Props = { photos: readonly SlideshowPhoto[]; title: string; locale: "es" | "en"; initial: number };

function PhotoViewer({ photos, title, locale, initial, preview, dismiss }: Props & { preview: string; dismiss: () => void }) {
  const [index, setIndex] = useState(initial);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const es = locale === "es";
  const piece = photos[index];
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const previous = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const track = strip.current;
    const thumb = track?.children[index] as HTMLElement | undefined;
    if (!track || !thumb) return;
    if (thumb.offsetLeft < track.scrollLeft || thumb.offsetLeft + thumb.offsetWidth > track.scrollLeft + track.clientWidth) {
      track.scrollLeft = thumb.offsetLeft - (track.clientWidth - thumb.offsetWidth) / 2;
    }
  }, [index]);

  function step(delta: number) {
    setZoomed(false);
    setIndex(value => (value + delta + photos.length) % photos.length);
  }

  return <dialog ref={dialog} aria-label={title} className={viewer.viewer}
    onCancel={event => { event.preventDefault(); dismiss(); }}
    onKeyDown={event => {
      if (zoomed || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }
    }}>
    <div className={styles.layout}>
      <header className={viewer.bar}>
        <span>{title}</span>
        <button type="button" className={viewer.control} onClick={dismiss} aria-label={es ? "Cerrar galería" : "Close gallery"}><X aria-hidden="true" size={22}/></button>
      </header>
      <div key={piece.image} className={styles.stage} data-zoomed={zoomed || undefined}
        role="region" aria-label={piece.alt} tabIndex={zoomed ? 0 : undefined}>
        <GalleryPhoto src={piece.image} alt={piece.alt} next={photos[(index + 1) % photos.length].image}
          preview={index === initial ? preview : undefined} sizes={zoomed ? "(min-width: 890px) 180vw, 1600px" : "100vw"}/>
      </div>
      <footer className={styles.footer}>
        <div className={styles.navigation}>
          <span className={viewer.count} aria-live="polite">{es ? "Foto" : "Photo"} {index + 1} {es ? "de" : "of"} {photos.length}{piece.meta && ` · ${piece.meta}`}</span>
          <div className={viewer.arrows}>
            <button type="button" className={viewer.control} aria-label={es ? "Ampliar fotografía" : "Zoom photograph"} aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}>{zoomed ? <ZoomOut size={19}/> : <ZoomIn size={19}/>}</button>
            {photos.length > 1 && <>
              <button type="button" className={viewer.control} aria-label={es ? "Foto anterior" : "Previous photo"} onClick={() => step(-1)}><ChevronLeft size={21}/></button>
              <button type="button" className={viewer.control} aria-label={es ? "Foto siguiente" : "Next photo"} onClick={() => step(1)}><ChevronRight size={21}/></button>
            </>}
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h2>{piece.title}</h2>
          {piece.description && <p>{piece.description}</p>}
        </div>
        {piece.credit && <div className={styles.credit}>{piece.credit}</div>}
        {(piece.href || !!piece.sources?.length) && <div className={styles.links}>
          {piece.href && <a href={piece.href}>{es ? "Consultar ficha" : "View record"}</a>}
          {piece.sources?.map(source => (
            <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}<ArrowUpRight size={14}/></a>
          ))}
        </div>}
        <div ref={strip} className={viewer.strip} role="group" aria-label={es ? "Miniaturas del álbum" : "Album thumbnails"}>
          {photos.map((item, i) => <button key={item.image} type="button" className={viewer.thumb}
            aria-label={`${i + 1}. ${item.title}`} aria-pressed={i === index}
            onClick={() => { setZoomed(false); setIndex(i); }}>
            <Image unoptimized src={galleryThumbnail(item.image)} alt="" width={112} height={72}/>
          </button>)}
        </div>
      </footer>
    </div>
  </dialog>;
}

export function PhotoSlideshowLink({ photos, title, locale, initial, href, className, label, children }: Props & {
  href: string; className?: string; label: string; children: ReactNode;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  return <>
    <a ref={opener} href={href} className={className} aria-label={label} aria-haspopup="dialog"
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        const cover = event.currentTarget.querySelector("img");
        setPreview(cover?.complete ? cover.currentSrc : "");
      }}>{children}</a>
    {preview !== null && createPortal(<PhotoViewer preview={preview} photos={photos} title={title} locale={locale} initial={initial} dismiss={() => {
      setPreview(null);
      requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
    }}/>, document.body)}
  </>;
}
