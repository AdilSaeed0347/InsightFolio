"use client";
import { useEffect } from "react";

// Fades in cards that start below the fold. Cards stay visible without JavaScript.
export default function CardReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.remove("pre-reveal");
        observer.unobserve(e.target);
      });
    });
    document.querySelectorAll(".pro .card").forEach((card) => {
      if (card.getBoundingClientRect().top > window.innerHeight) {
        card.classList.add("pre-reveal");
        observer.observe(card);
      }
    });
    return () => observer.disconnect();
  }, []);
  return null;
}
