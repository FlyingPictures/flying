"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Link2, Pause, Play, X } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { SITE_LOGO_URL } from "@/lib/site-config";
import type { Locale } from "@/i18n/config";
import { storyImageUrl, storyVideoUrl } from "@/lib/cloudinary";
import { stories, type StoryFrame } from "./catalog";
import styles from "./stories.module.css";

const copy = {
  es: { pause: "Pausar", play: "Reproducir", close: "Cerrar", prev: "Anterior", next: "Siguiente", finish: "Terminar", viewPackage: "Ver paquete" },
  en: { pause: "Pause", play: "Play", close: "Close", prev: "Previous", next: "Next", finish: "Finish", viewPackage: "View package" },
};

function StoryMedia({ frame, paused, onProgress, onEnd }: {
  frame: StoryFrame; paused: boolean; onProgress: (value: number) => void; onEnd: () => void;
}) {
  const poster = storyImageUrl(frame, "viewer");
  const videoRef = useRef<HTMLVideoElement>(null);
  const elapsed = useRef(0);
  const [ready, setReady] = useState(false);
  const [usePoster, setUsePoster] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || paused) return;
    let current = true;
    void video.play().catch(() => { if (current) setUsePoster(true); });
    return () => { current = false; video.pause(); };
  }, [paused, usePoster]);

  useEffect(() => {
    if (paused) return;
    const video = videoRef.current;
    if (!video && !ready) return;
    let tick: number;
    let last = performance.now();
    const update = (now: number) => {
      const delta = now - last;
      last = now;
      if (video) {
        if (video.duration > 0) onProgress(video.currentTime / video.duration);
      } else {
        elapsed.current += delta;
        const progress = Math.min(1, elapsed.current / 8500);
        onProgress(progress);
        if (progress === 1) { onEnd(); return; }
      }
      tick = requestAnimationFrame(update);
    };
    tick = requestAnimationFrame(update);
    return () => cancelAnimationFrame(tick);
  }, [ready, paused, usePoster, onProgress, onEnd]);

  return (
    <div className={styles.media} aria-hidden="true">
      <Image src={poster} alt="" fill unoptimized loading="eager"
        onLoad={() => setReady(true)} onError={() => setReady(true)} />
      {frame.video && !usePoster && <video ref={videoRef} muted playsInline preload="auto"
        poster={poster} src={storyVideoUrl(frame.video)}
        onEnded={paused ? undefined : onEnd} onError={() => setUsePoster(true)} />}
    </div>
  );
}

type Position = { group: number; index: number };
type Turn = { from: Position; direction: number };

type Gesture = { id: number; x: number; y: number; start: number };

const fullFrame = { transform: "none", clipPath: "inset(0 round 14px)" };

function coverFrame(dialog: HTMLDialogElement, cover: Element) {
  const rect = cover.getBoundingClientRect();
  // Layout offsets stay stable while the dialog is being dragged or animated.
  const x = rect.left + rect.width / 2 - dialog.offsetLeft - dialog.offsetWidth / 2;
  const y = rect.top + rect.height / 2 - dialog.offsetTop - dialog.offsetHeight / 2;
  const inset = Math.max(0, (dialog.offsetHeight - dialog.offsetWidth) / 2);
  return {
    transform: `translate(${x}px, ${y}px) scale(${rect.width / dialog.offsetWidth})`,
    clipPath: `inset(${inset}px 0 round 50%)`,
  };
}

export default function StoryViewer({ initial, locale, label, onClose, onSeen }: {
  initial: number; locale: Locale; label: string; onClose: () => void; onSeen: (id: string) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openingCover = useRef<Element | null>(null);
  const closing = useRef(false);
  const motion = useRef<Animation | null>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const [position, setPosition] = useState<Position>({ group: initial, index: 0 });
  const [turn, setTurn] = useState<Turn | null>(null);
  const incoming = useRef<HTMLDivElement>(null);
  const outgoing = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [held, setHeld] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const { group, index } = position;
  const story = stories[group];
  const t = copy[locale];
  const destination = story.pageLink ?? (story.packageSlug ? {
    href: `/product/${story.packageSlug}`, label: { es: copy.es.viewPackage, en: copy.en.viewPackage },
  } : undefined);
  const lastFrame = index === story.frames.length - 1;
  const finish = lastFrame && group === stories.length - 1;

  function releaseDrag() {
    gesture.current = null;
    setHeld(false);
    const dialog = dialogRef.current;
    if (dialog) {
      delete dialog.dataset.dragging;
      dialog.style.transform = "";
    }
  }

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const overflow = document.documentElement.style.overflow;
    const opener = document.activeElement;
    dialog.showModal();
    openingCover.current = opener?.querySelector("img") ?? null;
    if (openingCover.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      motion.current = dialog.animate([coverFrame(dialog, openingCover.current), fullFrame],
        { duration: 280, easing: "cubic-bezier(.2,.78,.2,1)" });
    }
    document.documentElement.style.overflow = "hidden";
    const visibility = () => {
      setHidden(document.hidden);
      releaseDrag();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      motion.current?.cancel();
      dialog.close();
      document.documentElement.style.overflow = overflow;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useLayoutEffect(() => {
    if (!turn || !incoming.current || !outgoing.current) return;
    const entry = incoming.current;
    const exit = outgoing.current;
    const sign = turn.direction;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    const animations: Animation[] = [];
    const finish = () => setTurn(null);
    preference.addEventListener("change", finish);

    // Keep the outgoing face visible while the incoming photograph (or video poster) decodes.
    async function rotate() {
      try { await entry.querySelector("img")?.decode(); } catch { /* Advance on a failed poster as well. */ }
      if (cancelled) return;
      if (preference.matches) { finish(); return; }
      const timing = { duration: 280, easing: "cubic-bezier(.3,0,.2,1)", fill: "both" } as const;
      const flat = "translateX(0%) rotateY(0deg)";
      const edge = (direction: number) => `translateX(${direction * 100}%) rotateY(${direction * 26}deg)`;
      // The right edge of one face and the left edge of the other travel together.
      exit.style.transformOrigin = sign > 0 ? "right center" : "left center";
      entry.style.transformOrigin = sign > 0 ? "left center" : "right center";
      animations.push(exit.animate([{ transform: flat }, { transform: edge(-sign) }], timing));
      const arrival = entry.animate([
        { transform: edge(sign), visibility: "visible" },
        { transform: flat, visibility: "visible" },
      ], timing);
      animations.push(arrival);
      arrival.onfinish = finish;
    }
    void rotate();
    return () => {
      cancelled = true;
      animations.forEach((animation) => { animation.onfinish = null; animation.cancel(); });
      preference.removeEventListener("change", finish);
    };
  }, [turn]);

  function goTo(next: Position) {
    const direction = Math.sign(next.group - group);
    setTurn(direction && !matchMedia("(prefers-reduced-motion: reduce)").matches
      ? { from: position, direction } : null);
    setPosition(next);
  }

  function closeViewer() {
    const dialog = dialogRef.current;
    if (closing.current || !dialog) return;
    closing.current = true;
    const cover = dialog.parentElement?.querySelector(`[data-story="${CSS.escape(story.id)}"] img`) ?? openingCover.current;
    if (!cover || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    const current = getComputedStyle(dialog);
    const from = { transform: current.transform, clipPath: current.clipPath === "none" ? "inset(0 round 14px)" : current.clipPath };
    motion.current?.cancel();
    dialog.dataset.closing = "true";
    const exit = dialog.animate([from, coverFrame(dialog, cover)], { duration: 200, easing: "cubic-bezier(.4,0,.3,1)", fill: "forwards" });
    motion.current = exit;
    exit.onfinish = onClose;
  }

  function move(forward: boolean) {
    if (closing.current) return;
    setHeld(false);
    gesture.current = null;
    if (forward && lastFrame) {
      onSeen(story.id);
      if (finish) closeViewer();
      else goTo({ group: group + 1, index: 0 });
    } else if (forward || index > 0) {
      goTo({ group, index: index + (forward ? 1 : -1) });
    } else if (group > 0) {
      goTo({ group: group - 1, index: stories[group - 1].frames.length - 1 });
    }
  }

  function pointerDown(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("button, a")) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: performance.now() };
    event.currentTarget.setPointerCapture(event.pointerId);
    setHeld(true);
  }

  function pointerMove(event: PointerEvent<HTMLElement>) {
    const start = gesture.current;
    const dialog = dialogRef.current;
    if (!start || start.id !== event.pointerId || !dialog || closing.current) return;
    const dy = Math.max(0, event.clientY - start.y);
    if (!dialog.dataset.dragging && (dy < 10 || dy < Math.abs(event.clientX - start.x))) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    dialog.dataset.dragging = "true";
    dialog.style.transform = `translateY(${dy * .65}px) scale(${1 - Math.min(dy / 1000, .13)})`;
  }

  function pointerUp(event: PointerEvent<HTMLElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (dy > 55 && dy > Math.abs(dx)) { closeViewer(); return; }
    releaseDrag();
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      const direction = dx < 0 ? 1 : -1;
      const nextGroup = group + direction;
      if (stories[nextGroup]) goTo({ group: nextGroup, index: 0 });
      else if (finish && direction > 0) closeViewer();
      return;
    }
    if (Math.abs(dx) < 14 && Math.abs(dy) < 14 && performance.now() - start.start < 350) {
      const box = event.currentTarget.getBoundingClientRect();
      move(start.x - box.left >= box.width * 0.35);
    }
  }

  return (
    <dialog ref={dialogRef} className={styles.dialog} aria-label={label}
      onCancel={(event) => { event.preventDefault(); closeViewer(); }}
      onClick={(event) => { if (event.target === event.currentTarget) closeViewer(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault(); move(event.key === "ArrowRight");
        } else if (event.key === " " && !(event.target as Element).closest("button, a")) {
          event.preventDefault(); setPaused(!paused);
        }
      }}>
      <article className={styles.card} data-held={held} onPointerDown={pointerDown} onPointerMove={pointerMove}
        onPointerUp={pointerUp} onLostPointerCapture={releaseDrag}
        onContextMenu={(event) => event.preventDefault()}>
        <div className={styles.stage}>
          {(turn ? [turn.from, position] : [position]).map((face) => {
            const active = face === position;
            const faceStory = stories[face.group];
            const frame = faceStory.frames[face.index];
            return (
              <div key={`${faceStory.id}-${face.index}`} className={styles.face}
                ref={active ? incoming : outgoing} data-entering={active && !!turn}
                aria-hidden={active ? undefined : true}>
                <StoryMedia frame={frame} paused={!active || !!turn || paused || held || hidden}
                  onProgress={(value) => { if (barRef.current) barRef.current.style.transform = `scaleX(${value})`; }}
                  onEnd={() => move(true)} />
                <div className={styles.shade} />
                <div className={styles.caption} aria-live={active ? "polite" : "off"} aria-atomic="true">
                  <small>{frame.eyebrow[locale]}</small>
                  <h2>{frame.title[locale]}</h2>
                  <p>{frame.body[locale]}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className={styles.top}>
          <div className={styles.progress} aria-hidden="true">
            {story.frames.map((item, i) => <span key={`${story.id}-${i}`}>
              <span key={index} ref={i === index ? barRef : undefined} style={{ transform: `scaleX(${i < index ? 1 : 0})` }} />
            </span>)}
          </div>
          <div className={styles.controls}>
            <Image className={styles.avatar} unoptimized src={SITE_LOGO_URL} alt="" width={32} height={32} />
            <div className={styles.byline}><b>Flying Pictures</b><span>{story.label[locale]}</span></div>
            <button type="button" aria-label={paused ? t.play : t.pause} onClick={() => setPaused(!paused)}>
              {paused ? <Play /> : <Pause />}
            </button>
            <button type="button" aria-label={t.close} onClick={closeViewer}><X /></button>
          </div>
        </div>
        <div className={styles.footer}>
          {destination && (
            <Link className={styles.packageLink} href={destination.href} prefetch={false}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setPaused(true); }}>
              <Link2 size={17} aria-hidden="true" />{destination.label[locale]}
            </Link>
          )}
          <button type="button" disabled={group === 0 && index === 0} aria-label={t.prev} onClick={() => move(false)}><ChevronLeft /></button>
          <button type="button" aria-label={finish ? t.finish : t.next} onClick={() => move(true)}><ChevronRight /></button>
        </div>
      </article>
    </dialog>
  );
}
