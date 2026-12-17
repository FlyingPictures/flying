"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GalleryVideo } from "./video-catalog";
import styles from "./video-viewer.module.css";

type Props = {
  videos: GalleryVideo[];
  initial: number;
  locale: "es" | "en";
  onClose: () => void;
};

export function VideoViewer({ videos, initial, locale, onClose }: Props) {
  const [index, setIndex] = useState(initial);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const es = locale === "es";
  const video = videos[index];
  const title = es ? "Videoteca de Flying" : "Flying video library";

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const track = strip.current;
    const selected = track?.children[index] as HTMLButtonElement | undefined;
    if (!track || !selected) return;
    const left = selected.offsetLeft;
    if (left < track.scrollLeft || left + selected.offsetWidth > track.scrollLeft + track.clientWidth) {
      track.scrollLeft = left - (track.clientWidth - selected.offsetWidth) / 2;
    }
  }, [index]);

  function move(delta: number) {
    setIndex(current => (current + delta + videos.length) % videos.length);
  }

  return (
    <dialog ref={dialog} className={styles.viewer} aria-label={title}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <div className={styles.layout}>
        <header className={styles.bar}>
          <span>{title}</span>
          <button type="button" className={styles.control} onClick={onClose} aria-label={es ? "Cerrar galería" : "Close gallery"}>
            <X size={22} aria-hidden="true"/>
          </button>
        </header>
        <div className={styles.stage}>
          <iframe key={video.url} src={video.playerSrc} title={video.title}
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"/>
        </div>
        <footer className={styles.footer}>
          <div className={styles.details}>
            <div className={styles.caption} aria-live="polite" aria-atomic="true">
              <span className={styles.count}>Video {index + 1} {es ? "de" : "of"} {videos.length} · {video.collection}</span>
              <h2>{video.title}</h2>
            </div>
            <div className={styles.arrows}>
              <button type="button" className={styles.control} onClick={() => move(-1)} aria-label={es ? "Video anterior" : "Previous video"}><ChevronLeft size={21}/></button>
              <button type="button" className={styles.control} onClick={() => move(1)} aria-label={es ? "Video siguiente" : "Next video"}><ChevronRight size={21}/></button>
            </div>
          </div>
          <a className={styles.source} href={video.url} target="_blank" rel="noreferrer">{es ? "Ver en" : "Watch on"} {video.platform}<ArrowUpRight size={14}/></a>
          <div ref={strip} className={styles.strip} role="group" aria-label={es ? "Elegir un video" : "Choose a video"}>
            {videos.map((item, i) => (
              <button key={item.url} type="button" className={styles.thumb} aria-pressed={i === index}
                aria-label={`${i + 1}. ${item.title}`} title={item.title} onClick={() => setIndex(i)}>
                <Image unoptimized src={item.poster} alt="" width={112} height={63} />
              </button>
            ))}
          </div>
        </footer>
      </div>
    </dialog>
  );
}
