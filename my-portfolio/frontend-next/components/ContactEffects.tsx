"use client";
import { useEffect } from "react";

export default function ContactEffects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const decorative = !reduced && window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const cleanups: (() => void)[] = [];
    const on = (target: EventTarget, type: string, fn: (e: never) => void) => {
      target.addEventListener(type, fn as EventListener);
      cleanups.push(() => target.removeEventListener(type, fn as EventListener));
    };
    const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector));
    const later = (fn: () => void, ms: number) => { const t = setTimeout(fn, ms); cleanups.push(() => clearTimeout(t)); };
    const whenSeen = (els: Element[], threshold: number, fn: (el: Element) => void) => {
      const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        observer.unobserve(e.target);
        fn(e.target);
      }), { threshold });
      els.forEach((el) => observer.observe(el));
      cleanups.push(() => observer.disconnect());
    };

    whenSeen(all(".reveal"), 0.15, (el) => later(() => el.classList.add("in-view"), Number(el.getAttribute("data-delay") || 0)));
    whenSeen(all("#chat-thread"), 0.4, () => {
      document.querySelector(".chat-bubble-client")?.classList.add("visible");
      const typing = document.getElementById("chat-typing");
      later(() => typing?.classList.add("visible"), reduced ? 0 : 500);
      later(() => { typing?.classList.remove("visible"); document.getElementById("chat-reply")?.classList.add("visible"); }, reduced ? 0 : 1900);
    });

    // Delegated, so it also covers the form button after React re-creates it.
    on(document, "click", (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(".ripple-target");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
      el.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });

    if (decorative) {
      all(".magnetic").forEach((el) => {
        on(el, "mousemove", (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${((e.clientX - r.left - r.width / 2) / r.width) * 10}px, ${((e.clientY - r.top - r.height / 2) / r.height) * 10}px)`;
        });
        on(el, "mouseleave", () => (el.style.transform = "translate(0, 0)"));
      });
      all(".tilt-card").forEach((el) => {
        on(el, "mousemove", (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `perspective(700px) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 8}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 8}deg)`;
        });
        on(el, "mouseleave", () => (el.style.transform = "perspective(700px) rotateX(0) rotateY(0)"));
      });
      const glow = document.getElementById("cursor-glow");
      if (glow) {
        on(document, "mousemove", (e: MouseEvent) => {
          glow.classList.add("active");
          glow.style.setProperty("--x", `${e.clientX}px`);
          glow.style.setProperty("--y", `${e.clientY}px`);
        });
        on(document, "mouseleave", () => glow.classList.remove("active"));
      }
    }

    const frame = document.getElementById("map-frame");
    const skeleton = document.getElementById("map-skeleton");
    if (frame && skeleton) {
      on(frame, "load", () => skeleton.classList.add("done"));
      later(() => skeleton.classList.add("done"), 4000); // the map may have loaded before this ran
    }

    const top = document.getElementById("back-to-top");
    if (top) {
      on(window, "scroll", () => top.classList.toggle("visible", window.scrollY > 500));
      on(top, "click", () => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));
    }
    all('a[href="#contact-form"]').forEach((link) => on(link, "click", (e: Event) => {
      const target = document.getElementById("contact-form") ?? document.getElementById("form-success");
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    }) );

    // Particles behind the final call to action
    const canvas = document.getElementById("cta-particles") as HTMLCanvasElement | null;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx && !reduced) {
      let dots: { x: number; y: number; r: number; vx: number; vy: number; a: number }[] = [];
      let frameId = 0;
      const build = () => {
        const rect = canvas.parentElement!.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        dots = Array.from({ length: Math.min(30, Math.floor(rect.width / 36)) }, () => ({
          x: Math.random() * rect.width, y: Math.random() * rect.height, r: Math.random() * 2 + 1,
          vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22, a: Math.random() * 0.3 + 0.12,
        }));
      };
      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of dots) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(59, 130, 246, ${p.a})`;
          ctx.fill();
        }
        frameId = requestAnimationFrame(tick);
      };
      build();
      on(window, "resize", build);
      const observer = new IntersectionObserver(([e]) => {
        cancelAnimationFrame(frameId);
        if (e.isIntersecting) tick();
      });
      observer.observe(canvas);
      cleanups.push(() => { observer.disconnect(); cancelAnimationFrame(frameId); });
    }
    return () => cleanups.forEach((f) => f());
  }, []);
  return null;
}
