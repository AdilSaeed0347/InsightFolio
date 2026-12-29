"use client";
import { useEffect } from "react";

export default function AboutEffects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // Hire Me menu
    const button = document.querySelector<HTMLButtonElement>(".hire-btn");
    const menu = document.querySelector<HTMLElement>(".hire-options");
    if (button && menu) {
      const set = (open: boolean) => { menu.classList.toggle("show", open); button.setAttribute("aria-expanded", String(open)); };
      const onClick = (e: MouseEvent) => {
        const target = e.target as Node;
        if (button.contains(target)) set(!menu.classList.contains("show"));
        else if (!menu.contains(target) || (target as Element).closest("a")) set(false);
      };
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && set(false);
      document.addEventListener("click", onClick);
      document.addEventListener("keydown", onKey);
      cleanups.push(() => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); });
    }

    // Scroll reveal, staggered inside a group
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const group = el.closest(".reveal-group");
        if (group) el.style.transitionDelay = `${Math.min(Array.from(group.querySelectorAll(".reveal")).indexOf(el), 8) * 70}ms`;
        el.classList.add("in-view");
        reveal.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => (reduced ? el.classList.add("in-view") : reveal.observe(el)));
    cleanups.push(() => reveal.disconnect());

    // Workflow timeline: light the steps one after another
    const section = document.querySelector(".about-workflow");
    if (section) {
      const steps = section.querySelectorAll<HTMLElement>(".workflow-step");
      const timers: number[] = [];
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        section.classList.add("in-view");
        steps.forEach((s, i) => timers.push(window.setTimeout(() => s.classList.add("active"), reduced ? 0 : 300 + i * 130)));
        observer.disconnect();
      }, { threshold: 0.25 });
      observer.observe(section);
      // New: click or hover a step to highlight it.
      steps.forEach((s) => {
        const focus = () => { s.classList.add("active"); s.style.transform = "translateY(-4px)"; };
        const blur = () => (s.style.transform = "");
        s.addEventListener("mouseenter", focus);
        s.addEventListener("mouseleave", blur);
        cleanups.push(() => { s.removeEventListener("mouseenter", focus); s.removeEventListener("mouseleave", blur); });
      });
      cleanups.push(() => { observer.disconnect(); timers.forEach(clearTimeout); });
    }
    return () => cleanups.forEach((f) => f());
  }, []);
  return null;
}
