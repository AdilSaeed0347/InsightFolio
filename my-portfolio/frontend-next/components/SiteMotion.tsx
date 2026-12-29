"use client";
import { useEffect } from "react";

// Tracks the cursor over any card so theme.css can light it.
export default function SiteMotion() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(".highlight-card,.principle-card,.toolkit-category,.mission-card,.info-card,.availability-card,.chat-card,.pj");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move);
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}
