"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useLocale } from "next-intl";
import { stories, storyCoverUrl } from "./catalog";
import type { Locale } from "@/i18n/config";
import styles from "./stories.module.css";

const StoryViewer = dynamic(() => import("./StoryViewer"), { ssr: false });

export function HomeStories() {
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<string>>(() => new Set());
  const [pointerInput, setPointerInput] = useState(false);

  // Tab can return to the rail from elsewhere on the page after a touch.
  useEffect(() => {
    if (!pointerInput) return;
    const restoreKeyboardFocus = () => setPointerInput(false);
    document.addEventListener("keydown", restoreKeyboardFocus, true);
    return () => document.removeEventListener("keydown", restoreKeyboardFocus, true);
  }, [pointerInput]);

  if (!stories.length) return null;
  const label = locale === "es" ? "Historias de Flying Pictures" : "Flying Pictures stories";
  return (
    <div className={styles.rail} role="group" aria-label={label}
      data-pointer-input={pointerInput || undefined} onPointerDownCapture={() => setPointerInput(true)}>
      {stories.map((story, index) => (
        <button key={story.id} type="button" className={styles.preview} aria-haspopup="dialog"
          data-story={story.id} data-seen={seen.has(story.id)} onClick={(event) => { event.currentTarget.focus({ preventScroll: true }); setOpen(index); }}>
          <span className={styles.ring}>
            <Image unoptimized src={storyCoverUrl(story)} width={144} height={144} alt="" />
          </span>
          <span>{story.label[locale]}</span>
        </button>
      ))}
      {open !== null && <StoryViewer initial={open} locale={locale} label={label}
        onClose={() => setOpen(null)}
        onSeen={(id) => setSeen((previous) => new Set(previous).add(id))} />}
    </div>
  );
}
