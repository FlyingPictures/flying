"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { GalleryVideo } from "./video-catalog";
import { VideoViewer } from "./video-viewer";
import styles from "./video-gallery.module.css";

type Locale = "es" | "en";
type VideoGroup = { id: string; title: string; videos: GalleryVideo[] };

function VideoShelf({ group, featured, locale, onOpen }: {
  group: VideoGroup;
  featured: boolean;
  locale: Locale;
  onOpen: (video: GalleryVideo, opener: HTMLAnchorElement) => void;
}) {
  const rail = useRef<HTMLUListElement>(null);
  const railId = useId();
  const [limits, setLimits] = useState({ previous: false, next: false });
  const spanish = locale === "es";
  const play = spanish ? "Reproducir" : "Play";

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const measure = () => {
      const previous = element.scrollLeft > 2;
      const next = element.scrollLeft + element.clientWidth < element.scrollWidth - 2;
      setLimits(current => current.previous === previous && current.next === next ? current : { previous, next });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    measure();
    element.addEventListener("scroll", measure, { passive: true });
    return () => {
      resize.disconnect();
      element.removeEventListener("scroll", measure);
    };
  }, [group.videos.length]);

  function scroll(direction: number) {
    const element = rail.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth * 0.85 });
  }

  return (
    <section id={group.id} className={styles.shelf} aria-labelledby={railId + "-title"}>
      <header className={styles.shelfHeader}>
        <h3 id={railId + "-title"}>{group.title}</h3>
        {(limits.previous || limits.next) && (
          <div className={styles.navigation}>
            <button type="button" aria-controls={railId} disabled={!limits.previous}
              aria-label={`${spanish ? "Ver anteriores" : "Show previous videos"} · ${group.title}`}
              onClick={() => scroll(-1)}><ChevronLeft aria-hidden="true" size={19}/></button>
            <button type="button" aria-controls={railId} disabled={!limits.next}
              aria-label={`${spanish ? "Ver siguientes" : "Show next videos"} · ${group.title}`}
              onClick={() => scroll(1)}><ChevronRight aria-hidden="true" size={19}/></button>
          </div>
        )}
      </header>
      <ul ref={rail} id={railId} className={styles.rail}>
        {group.videos.map((video, index) => {
          const lead = featured && index === 0;
          return (
            <li key={video.url} className={lead ? styles.lead : undefined}>
              <a href={video.url} className={styles.card} aria-haspopup="dialog" aria-label={`${play} · ${video.title}`}
                onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                  event.preventDefault();
                  onOpen(video, event.currentTarget);
                }}>
                <Image src={video.poster} alt="" width={480} height={360} unoptimized loading="lazy" />
                <span className={styles.cardInfo}>
                  <span className={styles.cardTitle}>{video.title}</span>
                  <span className={styles.play} aria-hidden="true"><Play size={15} fill="currentColor"/>{lead && play}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function VideoGallery({ groups, locale }: { groups: VideoGroup[]; locale: Locale }) {
  const [selected, setSelected] = useState<{ videos: GalleryVideo[]; index: number } | null>(null);
  const trigger = useRef<HTMLAnchorElement | null>(null);
  const total = groups.reduce((count, group) => count + group.videos.length, 0);
  const open = (videos: GalleryVideo[], video: GalleryVideo, opener: HTMLAnchorElement) => {
    trigger.current = opener;
    opener.focus({ preventScroll: true });
    setSelected({ videos, index: videos.indexOf(video) });
  };
  function close() {
    setSelected(null);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.inner}>
        <header className={styles.heading}>
          <h2 id="video-gallery-title">{locale === "es" ? "Videos y entrevistas" : "Videos and interviews"}</h2>
          <span>{total} videos</span>
        </header>
        {groups.map((group, index) => (
          <VideoShelf key={group.id} group={group} featured={index === 0} locale={locale} onOpen={(video, opener) => open(group.videos, video, opener)}/>
        ))}
      </div>
      {selected !== null && <VideoViewer videos={selected.videos} initial={selected.index} locale={locale} onClose={close}/>}
    </div>
  );
}
