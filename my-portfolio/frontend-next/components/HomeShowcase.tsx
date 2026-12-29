"use client";
import { useEffect, useState } from "react";

const MEDIUM = "https://medium.com/@adilahmad0347";
const roles = ["Machine Learning Engineer", "Applied LLM Engineer", "RAG Developer", "Computer Vision Engineer", "Deep Learning Practitioner"];
const certs = [
  { img: "ML_cer.png", title: "Supervised Machine Learning: Regression and Classification", by: "DeepLearning.AI and Stanford, 7 Sep 2025", id: "4G51KHQUXCN0" },
  { img: "UNsup_cer.png", title: "Unsupervised Learning, Recommenders, Reinforcement Learning", by: "DeepLearning.AI and Stanford, 12 Sep 2025", id: "PIY6AYK094M2" },
  { img: "Advan_cer.png", title: "Advanced Learning Algorithms", by: "DeepLearning.AI and Stanford, 19 Sep 2025", id: "3T2RBSQIGXW2" },
  { img: "AI_simple.png", title: "AI Introduction", by: "SimpleLearn, 25 Aug 2025", id: "" },
  { img: "Cs50.png", title: "CS50", by: "Udemy, 20 Sep 2025", id: "" },
];
const articles = [
  "When Your RAG Retriever Lies to You: Understanding Corrective RAG (CRAG)",
  "Understanding Hypothetical Retrieval: The Next Step Toward Smarter AI Systems",
  "From Research to Production PyTorch",
  "The Evolution of Retrieval-Augmented Generation (RAG)",
  "How Deepseek introduces Mixture of Experts system",
  "Why Claude and Grok rapidly took high position in LLMs",
  "Domain expertise is more valuable than coding in the era of AI",
  "Why Aspiring Generative AI Engineers Should Learn with Google Gemini",
];

export function TypedRole() {
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, n = roles[0].length, del = true, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      n += del ? -1 : 1;
      setText(roles[i].slice(0, n));
      let wait = del ? 30 : 80;
      if (del && n === 0) { del = false; i = (i + 1) % roles.length; wait = 400; }
      else if (!del && n === roles[i].length) { del = true; wait = 2200; }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 2200);
    return () => clearTimeout(t);
  }, []);
  return <p className="hm-role">{text}<i aria-hidden="true" /></p>;
}

export function Certificates() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % certs.length), 4500);
    return () => clearInterval(t);
  }, [paused]);
  const c = certs[i];
  return (
    <div className="hm-certs" data-paused={paused || undefined} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
      <a key={c.img} className="hm-shot" href={`/documents/${c.img}`} target="_blank" rel="noopener">
        <img src={`/documents/${c.img}`} alt={`${c.title} certificate`} />
      </a>
      <div>
        <ul>
          {certs.map((x, k) => (
            <li key={x.img}><button type="button" aria-pressed={k === i} onClick={() => { setI(k); setPaused(true); }}>{x.title}</button></li>
          ))}
        </ul>
        <p>{c.by}</p>
        {c.id && <a href={`https://coursera.org/verify/${c.id}`} target="_blank" rel="noopener">Verify this certificate</a>}
      </div>
    </div>
  );
}

export function Articles() {
  return (
    <ul className="hm-articles">
      {articles.map((a) => <li key={a}><a className="hm-card" href={MEDIUM} target="_blank" rel="noopener">{a}</a></li>)}
    </ul>
  );
}

// Reveals sections on scroll and moves the card spotlight with the cursor.
export function Motion() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(".hm-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    const seen = new IntersectionObserver((list) => list.forEach((x) => {
      if (!x.isIntersecting) return;
      x.target.classList.remove("hm-wait");
      seen.unobserve(x.target);
    }), { rootMargin: "0px 0px -60px" });
    document.querySelectorAll(".hm section:not(.hm-hero)").forEach((s) => {
      s.classList.add("hm-wait");
      seen.observe(s);
    });
    document.addEventListener("pointermove", move);
    return () => { seen.disconnect(); document.removeEventListener("pointermove", move); };
  }, []);
  return null;
}

export function ArticleToast() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem("toast-closed")) return; } catch {}
    const t = setTimeout(() => setShow(true), 3000);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  const close = () => { setShow(false); try { sessionStorage.setItem("toast-closed", "1"); } catch {} };
  return (
    <div className="hm-toast" role="status">
      <a href={MEDIUM} target="_blank" rel="noopener" onClick={close}>New on Medium: Understanding Corrective RAG</a>
      <button type="button" onClick={close} aria-label="Dismiss notification">×</button>
    </div>
  );
}
