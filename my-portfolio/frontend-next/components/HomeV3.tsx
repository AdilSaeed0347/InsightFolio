"use client";
import { useEffect, useRef, useState } from "react";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Loader() {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("v3-seen"); } catch {}
    if (seen || calm()) { document.querySelector(".v3")?.classList.add("v3-fast"); setGone(true); return; }
    const t = setInterval(() => setN((v) => Math.min(100, v + 4)), 45);
    const end = setTimeout(() => { setGone(true); try { sessionStorage.setItem("v3-seen", "1"); } catch {} }, 1900);
    return () => { clearInterval(t); clearTimeout(end); };
  }, []);
  if (gone) return null;
  return (
    <div className={`v3-loader${n === 100 ? " v3-up" : ""}`} aria-hidden="true">
      <b>Adil</b><b>Saeed</b><span>{n}</span>
    </div>
  );
}

export function Letters({ word, start }: { word: string; start: number }) {
  return (
    <span aria-label={word}>
      {[...word].map((c, i) => <i key={i} aria-hidden="true" style={{ "--d": start + i } as React.CSSProperties}>{c}</i>)}
    </span>
  );
}

export function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm()) return;
    const paint = () => {
      const p = (innerHeight * 0.85 - el.getBoundingClientRect().top) / (innerHeight * 0.5);
      const words = el.querySelectorAll("span");
      words.forEach((w, i) => { w.style.opacity = i < p * words.length ? "1" : "0.15"; });
    };
    paint();
    addEventListener("scroll", paint, { passive: true });
    return () => removeEventListener("scroll", paint);
  }, []);
  return <p ref={ref} className="v3-about">{text.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>;
}

type Project = { name: string; img: string; text: string; tags: string; link: string };

export function Projects({ items }: { items: Project[] }) {
  const [on, setOn] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className="v3-works" onPointerMove={(e) => { if (box.current) box.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 110}px)`; }} onPointerLeave={() => setOn(null)}>
      {items.map((p, i) => (
        <a key={p.name} href={p.link} target="_blank" rel="noopener" onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
          <span>0{i + 1}</span>
          <img src={`/documents/${encodeURIComponent(p.img)}`} alt="" loading="lazy" />
          <div><h3>{p.name}</h3><p>{p.text}</p><small>{p.tags}</small></div>
          <em aria-hidden="true">→</em>
        </a>
      ))}
      <div ref={box} className={`v3-float${on === null ? "" : " v3-show"}`} aria-hidden="true">
        {on !== null && <img src={`/documents/${encodeURIComponent(items[on].img)}`} alt="" />}
      </div>
    </div>
  );
}

const skills: [string, string, string][] = [
  ["Python", "Backend", "Used in the GIKI chatbot and CardioDiagnosis."],
  ["FastAPI", "Backend", "The API behind InsightFolio and the GIKI chatbot."],
  ["FAISS", "AI", "Vector search in both RAG projects."],
  ["BM25", "AI", "Keyword side of InsightFolio’s hybrid retrieval."],
  ["Groq", "AI", "Runs the language model for the InsightFolio chatbot."],
  ["Hugging Face", "AI", "Used in the GIKI prospectus chatbot."],
  ["Scikit-learn", "AI", "Random Forest and SVM models in CardioDiagnosis."],
  ["PyTorch", "AI", "Deep learning toolkit."],
  ["OpenCV", "AI", "Computer vision toolkit."],
  ["Next.js", "Web", "This portfolio’s frontend."],
  ["Docker", "Tools", "Packaging and deployment."],
  ["Git", "Tools", "Version control."],
];

export function Keyboard() {
  const [i, setI] = useState(0);
  const [group, setGroup] = useState("All");
  return (
    <>
      <div className="v3-filters">
        {["All", "AI", "Backend", "Web", "Tools"].map((g) => <button key={g} type="button" className="v3-btn" aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>)}
      </div>
      <div className="v3-keys">
        <div className="v3-board">
          {skills.map(([name, g], k) => (
            <button key={name} type="button" className={group === "All" || group === g ? "" : "v3-dim"} aria-pressed={k === i} onClick={() => setI(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)}>{name}</button>
          ))}
        </div>
        <p aria-live="polite"><b>{skills[i][0]}</b>{skills[i][2]}</p>
      </div>
    </>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="v3-btn" onClick={() => navigator.clipboard.writeText(email).then(() => setDone(true), () => {})}>
      {done ? "✓ Copied" : "Copy email"}
    </button>
  );
}

export function Effects() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }));
    tick();
    const clock = setInterval(tick, 30000);
    const seen = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove("v3-wait"); seen.unobserve(e.target); }
    }), { rootMargin: "0px 0px -80px" });
    if (!calm()) document.querySelectorAll(".v3-reveal").forEach((el) => { el.classList.add("v3-wait"); seen.observe(el); });
    return () => { clearInterval(clock); seen.disconnect(); };
  }, []);
  return <span className="v3-time">Peshawar {time}</span>;
}
