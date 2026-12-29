"use client";
import { useEffect, useRef, useState } from "react";

const FAQ = [
  ["Do you work remotely?", "Yes, I work remotely with clients and teams anywhere, and I'm comfortable with asynchronous communication across time zones."],
  ["What technologies do you specialize in?", "Python, FastAPI, LangChain/LangGraph, Hugging Face, PyTorch/TensorFlow, and building production RAG and agentic AI systems, alongside full-stack web development."],
  ["Are you available for freelance work?", "Yes, I'm currently open to freelance projects as well as full-time opportunities — see the Status card above for the latest."],
  ["Can we schedule a meeting?", "Absolutely, send a message with a bit of context and a few times that work for you, and I'll confirm a slot."],
  ["How quickly do you respond?", "Usually within 24 hours — often sooner during the day (PKT, UTC+5)."],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  // classList (not className) so the scroll-reveal class is never overwritten.
  useEffect(() => {
    items.current.forEach((item, i) => {
      if (!item) return;
      item.classList.toggle("open", i === open);
      const answer = item.querySelector<HTMLElement>(".faq-answer")!;
      answer.style.maxHeight = i === open ? `${answer.scrollHeight}px` : "";
    });
  }, [open]);

  return (
    <div className="faq-accordion">
      {FAQ.map(([q, a], i) => (
        <div className="faq-item reveal" data-anim="fade-up" data-delay={i * 60} key={q} ref={(el) => { items.current[i] = el; }}>
          <button className="faq-question" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {q}<span className="faq-arrow" aria-hidden="true">▾</span>
          </button>
          <div className="faq-answer"><p>{a}</p></div>
        </div>
      ))}
    </div>
  );
}
