"use client";
import { useRef, useState, type FormEvent } from "react";

const SERVICES = [["AI / ML Engineering", "ML Engineering"], ["LLM / Chatbot Integration", "AI Integration"], ["Full-Stack Development", "Full-Stack Development"], ["Consulting", "Consulting"], ["Other", "Other"]];
const BUDGETS = [["", "Not sure yet"], ["Under $100", "Under $100"], ["$200 - $1000", "$200 – $1000"], ["$2000 - $3000", "$2000 – $3000"], ["$5000+", "$5,000+"]];
const EMPTY = { company: "", name: "", email: "", subject: "", service: "", budget: "", message: "" };
type Field = keyof typeof EMPTY;
const REQUIRED: Field[] = ["name", "email", "subject", "service", "message"];

function check(field: Field, raw: string): string {
  const value = raw.trim();
  if (REQUIRED.includes(field) && !value) return "This field is required.";
  if (field === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
  if (field === "message" && value && value.length < 10) return "Message must be at least 10 characters.";
  return "";
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [notice, setNotice] = useState("");
  const lastSent = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const notify = (text: string) => {
    clearTimeout(timer.current);
    setNotice(text);
    timer.current = setTimeout(() => setNotice(""), 5000);
  };

  // `errors[f] === ""` means checked and fine; undefined means not checked yet.
  const bind = (f: Field) => ({
    id: f,
    name: f,
    value: values[f],
    onChange: (e: { target: { value: string } }) => {
      const value = e.target.value;
      setValues((v) => ({ ...v, [f]: value }));
      if (errors[f]) setErrors((x) => ({ ...x, [f]: check(f, value) }));
    },
    onBlur: () => setErrors((x) => ({ ...x, [f]: check(f, values[f]) })),
  });
  const group = (f: Field, extra = "") =>
    `form-group floating${extra}${errors[f] ? " invalid" : errors[f] === "" && values[f].trim() ? " valid" : ""}`;
  const error = (f: Field) => <span className="field-error" role="alert">{errors[f]}</span>;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (values.company.trim()) return setValues(EMPTY);
    if (Date.now() - lastSent.current < 8000) return notify("Please wait a few seconds before sending again.");
    const found = Object.fromEntries(REQUIRED.map((f) => [f, check(f, values[f])]));
    setErrors(found);
    if (Object.values(found).some(Boolean)) return notify("Please fix the highlighted fields.");

    const extras = [values.service && `Service Required: ${values.service}`, values.budget && `Budget: ${values.budget}`].filter(Boolean);
    const message = extras.length ? `${extras.join(" | ")}\n\n${values.message.trim()}` : values.message.trim();
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(), subject: values.subject.trim(), message }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) return notify(result.error || "Something went wrong. Please try again.");
      lastSent.current = Date.now();
      setSent(true);
      setValues(EMPTY);
      setErrors({});
    } catch (err) {
      console.error("Contact form error:", err);
      notify("Could not send your message. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {!sent && (
        <form id="contact-form" className="contact-form" noValidate onSubmit={submit}>
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input type="text" tabIndex={-1} autoComplete="off" {...bind("company")} />
          </div>
          {([["name", "text", "Full Name", 80], ["email", "email", "Email Address", 120], ["subject", "text", "Subject", 120]] as const).map(([f, type, label, max]) => (
            <div className={group(f)} key={f}>
              <input type={type} required maxLength={max} placeholder=" " {...bind(f)} />
              <label htmlFor={f}>{label}</label>
              <span className="field-status" aria-hidden="true" />
              {error(f)}
            </div>
          ))}
          <div className="form-row">
            <div className={group("service", " select-group")}>
              <select required {...bind("service")}>
                <option value="" disabled hidden />
                {SERVICES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
              <label htmlFor="service">Service Required</label>
              {error("service")}
            </div>
            <div className={group("budget", " select-group")}>
              <select {...bind("budget")}>{BUDGETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              <label htmlFor="budget">Budget (Optional)</label>
            </div>
          </div>
          <div className={group("message")}>
            <textarea rows={5} required maxLength={2000} placeholder=" " {...bind("message")} />
            <label htmlFor="message">Message</label>
            <span className="char-counter"><span id="char-count">{values.message.length}</span>/2000</span>
            {error("message")}
          </div>
          <button type="submit" className={`btn-glow submit-btn ripple-target${sending ? " loading" : ""}`} disabled={sending}>
            <span className="btn-label">{sending ? "Sending..." : "Send Message"}</span>
            <span className="btn-spinner" aria-hidden="true" />
          </button>
        </form>
      )}
      {sent && (
        <div id="form-success" className="form-success">
          <span className="success-check" aria-hidden="true">
            <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" fill="none" /><path fill="none" d="m14 27 8 8 16-16" /></svg>
          </span>
          <h3>Message Sent!</h3>
          <p>Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
          <button type="button" className="btn-glow send-another-btn" onClick={() => setSent(false)}>Send Another Message</button>
        </div>
      )}
      <div id="form-message" className={`form-message error${notice ? "" : " hidden"}`} aria-live="polite">{notice}</div>
    </>
  );
}
