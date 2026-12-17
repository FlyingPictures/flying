"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import type { GalleryVideo } from "./video-catalog";
import { VideoViewer } from "./video-viewer";
import cards from "./video-gallery.module.css";
import styles from "./archive.module.css";

type Film = {
  id: string;
  video: GalleryVideo;
  description?: string;
  sources?: { label: string; url: string }[];
};

export function DocumentaryGallery({ films, locale }: { films: Film[]; locale: "es" | "en" }) {
  const [selected, setSelected] = useState<number | null>(null);
  const spanish = locale === "es";

  return (
    <>
      <ul className={styles.documentaryRail} aria-label={spanish ? "Documentales en Vimeo" : "Documentaries on Vimeo"}>
        {films.map(({ id, video, description, sources }, index) => (
          <li key={id} id={id}>
            <h3>
              <a className={`${cards.card} ${styles.documentaryCard}`} href={video.url} aria-haspopup="dialog"
                aria-label={`${spanish ? "Reproducir" : "Play"} · ${video.title}`}
                onClick={event => {
                  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  event.currentTarget.focus({ preventScroll: true });
                  setSelected(index);
                }}>
                <Image src={video.poster} alt="" width={640} height={360} unoptimized loading="lazy"/>
                <span className={cards.cardInfo}>
                  <span className={cards.cardTitle}>{video.title}</span>
                  <span className={cards.play}><Play size={15} fill="currentColor" aria-hidden="true"/></span>
                </span>
              </a>
            </h3>
            {description && <p>{description}</p>}
            {sources && <div className={styles.sources}>{sources.map(source => (
              <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                {spanish ? "Crónica del evento" : "Event coverage"} · {source.label}<ArrowUpRight size={14} aria-hidden="true"/>
              </a>
            ))}</div>}
          </li>
        ))}
      </ul>
      {selected !== null && <VideoViewer videos={films.map(film => film.video)} initial={selected} locale={locale} onClose={() => setSelected(null)}/>}
    </>
  );
}
