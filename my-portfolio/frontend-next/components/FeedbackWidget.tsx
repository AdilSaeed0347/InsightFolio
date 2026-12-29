"use client";
import { useEffect, useState } from "react";

const MAX = 300;
const KEY = "fw_submitted";

export default function FeedbackWidget() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // spam trap
  const [errors, setErrors] = useState<{ rating?: boolean; message?: boolean; submit?: string }>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    try { if (localStorage.getItem(KEY) === "1") return; } catch { /* storage blocked */ }
    setMounted(true);
    const t = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [open]);

  if (!mounted) return null;

  const submit = async () => {
    const found = { rating: rating < 1, message: !message.trim() };
    setErrors(found);
    if (found.rating || found.message) return;
    setSending(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() || null, rating, feedback: message.trim(), website }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not send your feedback. Please try again.");
      }
      try { localStorage.setItem(KEY, "1"); } catch { /* ignore */ }
      setDone(true);
      setTimeout(() => { setOpen(false); setTimeout(() => setMounted(false), 500); }, 2000);
    } catch (e) {
      setSending(false);
      setErrors({ submit: e instanceof Error ? e.message : "Could not send your feedback. Please try again." });
    }
  };

  const shown = open ? " fw-visible" : "";
  return (
    <>
      <link rel="stylesheet" href="/styles/feedback.css" />
      <button type="button" id="fw-toggle" className={`fw-toggle${visible ? " fw-visible" : ""}${open ? " fw-active-open" : ""}`}
        aria-haspopup="dialog" aria-expanded={open} aria-controls="fw-modal" onClick={() => setOpen(true)}>
        <span className="fw-toggle-icon" aria-hidden="true">💬</span>
        <span className="fw-toggle-label">Share Feedback</span>
      </button>
      <div id="fw-overlay" className={`fw-overlay${shown}`} hidden={!open} onClick={() => setOpen(false)} />
      <div id="fw-modal" className={`fw-modal${shown}`} role="dialog" aria-modal="true" aria-labelledby="fw-title" hidden={!open}>
        <div className="fw-modal-inner">
          <button id="fw-close" className="fw-close" type="button" aria-label="Close feedback form" onClick={() => setOpen(false)}>✕</button>
          {done ? (
            <div id="fw-success-view" className="fw-view fw-success-view">
              <div className="fw-success-check" aria-hidden="true">✓</div>
              <p className="fw-success-text">Thank you for your feedback!</p>
            </div>
          ) : (
            <div id="fw-form-view" className="fw-view">
              <h2 id="fw-title" className="fw-title">Share your feedback</h2>
              <p className="fw-subtitle">Tell me what works and what could be better.</p>
              <div className="fw-field">
                <label className="fw-label">Rating</label>
                <div id="fw-stars" className="fw-stars" role="radiogroup" aria-label="Rate 1 to 5 stars">
                  {[1, 2, 3, 4, 5].map((v) => (
                    <button key={v} type="button" role="radio" aria-checked={v === rating} aria-label={`${v} star${v > 1 ? "s" : ""}`}
                      className={`fw-star${v <= (hover || rating) ? " fw-active" : ""}${v <= hover ? " fw-hovered" : ""}`}
                      onMouseEnter={() => setHover(v)} onMouseLeave={() => setHover(0)}
                      onClick={() => { setRating(v); setErrors((e) => ({ ...e, rating: false })); }}>★</button>
                  ))}
                </div>
                {errors.rating && <p className="fw-error">Please select a rating.</p>}
              </div>
              <div className="fw-field">
                <label htmlFor="fw-name" className="fw-label">Name <span className="fw-optional">(optional)</span></label>
                <input id="fw-name" className="fw-input" type="text" placeholder="Your name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="fw-field">
                <label htmlFor="fw-message" className="fw-label">Feedback</label>
                <textarea id="fw-message" className={`fw-textarea${errors.message ? " fw-invalid" : ""}`} placeholder="Share your thoughts..."
                  maxLength={MAX} rows={4} value={message}
                  onChange={(e) => { setMessage(e.target.value); if (e.target.value) setErrors((x) => ({ ...x, message: false })); }} />
                <div className="fw-meta-row">
                  {errors.message && <p className="fw-error">Please enter your feedback.</p>}
                  <span id="fw-counter" className="fw-counter">{message.length}/{MAX}</span>
                </div>
              </div>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website}
                onChange={(e) => setWebsite(e.target.value)} style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
              <button id="fw-submit" className="fw-submit" type="button" disabled={sending} onClick={submit}>Submit Feedback</button>
              {errors.submit && <p className="fw-error">{errors.submit}</p>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
