"use client";

import { ArrowDown, ChevronDown, List } from "lucide-react";
import { useRef } from "react";
import styles from "./archive.module.css";

export function MobileArchiveIndex({ title, sections }: { title: string; sections: string[][] }) {
  const menu = useRef<HTMLDetailsElement>(null);

  return (
    <details ref={menu} className={styles.mobileIndex}
      onKeyDown={event => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          menu.current.querySelector("summary")?.focus();
        }
      }}>
      <summary><List size={20} aria-hidden="true"/>{title}<ChevronDown size={18} aria-hidden="true"/></summary>
      <ul>
        {sections.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} onClick={event => {
              if (menu.current && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) menu.current.open = false;
            }}>{label}<ArrowDown size={15} aria-hidden="true"/></a>
          </li>
        ))}
      </ul>
    </details>
  );
}
