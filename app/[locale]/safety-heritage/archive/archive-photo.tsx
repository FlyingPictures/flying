"use client";

import Image from "next/image";
import { Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import styles from "./archive.module.css";

type Props = {
  src: string;
  alt: string;
  caption: string;
  locale: string;
  featured?: boolean;
  documentScan?: boolean;
};

export function ArchivePhoto({ src, alt, caption, locale, featured = false, documentScan = false }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const es = locale === "es";

  return (
    <>
      <button type="button" className={styles.photo}
        data-document={documentScan || undefined}
        aria-label={`${es ? "Ampliar imagen" : "Enlarge image"} · ${caption}`}
        onClick={() => {
          setZoomed(false);
          dialog.current?.showModal();
          closeButton.current?.focus();
        }}>
        <Image src={src} alt={alt} width={1200} height={800} unoptimized
          loading={featured ? "eager" : "lazy"} fetchPriority={featured ? "high" : undefined}/>
        <span className={styles.expand}><Expand aria-hidden="true" size={17}/></span>
      </button>
      <dialog ref={dialog} aria-label={caption} className={styles.viewer} onClick={event => {
        if (event.target !== dialog.current) return;
        const bounds = dialog.current.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current.close();
      }}>
        <div className={styles.viewerBar}>
          <span>{caption}</span>
          {documentScan && <button type="button" aria-pressed={zoomed}
            aria-label={es ? "Zoom del documento" : "Document zoom"}
            onClick={() => setZoomed(value => !value)}>
            {zoomed ? <ZoomOut size={19}/> : <ZoomIn size={19}/>}
          </button>}
          <button ref={closeButton} type="button" aria-label={es ? "Cerrar imagen" : "Close image"} onClick={() => dialog.current?.close()}><X size={21}/></button>
        </div>
        <div className={styles.viewerCanvas} data-zoomed={zoomed || undefined}
          tabIndex={zoomed ? 0 : undefined} role={zoomed ? "region" : undefined} aria-label={zoomed ? caption : undefined}>
          <Image src={src} alt={alt} width={1600} height={1000} loading="lazy" unoptimized/>
        </div>
      </dialog>
    </>
  );
}
