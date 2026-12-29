import type { Metadata } from "next";
import ContactEffects from "@/components/ContactEffects";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import FeedbackWidget from "@/components/FeedbackWidget";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Styles from "@/components/Styles";

export const metadata: Metadata = { title: "Contact - My Portfolio" };

export default function Contact() {
  return (
    <>
      <Styles files={["global", "contact", "chatbot"]} />
<div className="contact-bg" aria-hidden="true">
<span className="bg-blob bg-blob-1"></span>
<span className="bg-blob bg-blob-2"></span>
<span className="bg-grid"></span>
<span className="bg-noise"></span>
</div>
{/* Cursor-follow glow (desktop only, disabled on touch / reduced-motion via JS) */}
<div id="cursor-glow" className="cursor-glow" aria-hidden="true"></div>
<div className="page-wrapper">
        <Navbar current="/contact" />
<main className="main-content">
{/* ============================= HERO ============================= */}
<section className="hero-section">
<div className="container">
<h1 className="hero-title reveal" data-anim="fade-up">
Let's Build Something <span className="hero-highlight">Amazing</span> Together
</h1>
<span className="hero-underline reveal" data-anim="zoom" aria-hidden="true"></span>
<p className="hero-subtitle reveal" data-anim="fade-up" data-delay="120">
Have a project in mind, a role to discuss, or just want to say hello?
I'd love to hear from you — I usually reply within a day.
</p>
</div>
</section>
{/* ===================== CONTACT INFO CARDS ===================== */}
<section className="info-cards-section">
<div className="container">
<div className="info-cards-grid">
<div className="glass-card info-card tilt-card reveal" data-anim="fade-up" data-delay="0">
<span className="info-card-border" aria-hidden="true"></span>
<span className="info-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 6h16v12H4z" strokeLinejoin="round"/><path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
</span>
<h3>Email</h3>
<p><a href="mailto:adilahmad0347@gmail.com">adilahmad0347@gmail.com</a></p>
</div>
<div className="glass-card info-card tilt-card reveal" data-anim="fade-up" data-delay="80">
<span className="info-card-border" aria-hidden="true"></span>
<span className="info-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" strokeLinejoin="round"/><circle cx="12" cy="9.5" r="2.4"/></svg>
</span>
<h3>Location</h3>
<p>Peshawar, Pakistan</p>
</div>
<div className="glass-card info-card tilt-card reveal" data-anim="fade-up" data-delay="160">
<span className="info-card-border" aria-hidden="true"></span>
<span className="info-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2" strokeLinecap="round" strokeLinejoin="round"/></svg>
</span>
<h3>Time Zone</h3>
<p>PKT &middot; UTC+5</p>
</div>
<div className="glass-card info-card tilt-card reveal" data-anim="fade-up" data-delay="240">
<span className="info-card-border" aria-hidden="true"></span>
<span className="info-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="9"/></svg>
</span>
<h3>Status</h3>
<p>Available for Freelance &amp; Full-Time Opportunities</p>
</div>
<div className="glass-card info-card tilt-card reveal" data-anim="fade-up" data-delay="320">
<span className="info-card-border" aria-hidden="true"></span>
<span className="info-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" strokeLinejoin="round"/></svg>
</span>
<h3>Response Time</h3>
<p>Usually replies within 24 hours</p>
</div>
</div>
</div>
</section>
{/* ========================= MAIN CONTENT GRID ========================= */}
<section className="contact-section">
<div className="container">
<div className="contact-content">
{/* ---------- LEFT COLUMN ---------- */}
<div className="contact-left">
{/* Availability card */}
<div className="glass-card availability-card tilt-card reveal" data-anim="slide-right">
<div className="availability-header">
<span className="pulse-dot" aria-hidden="true"></span>
<h3>Currently Available</h3>
</div>
<p className="availability-sub">Open for:</p>
<ul className="availability-list">
<li><span className="check-icon" aria-hidden="true">✔</span> Freelance Projects</li>
<li><span className="check-icon" aria-hidden="true">✔</span> Full-Time Jobs</li>
<li><span className="check-icon" aria-hidden="true">✔</span> Remote Work</li>
<li><span className="check-icon" aria-hidden="true">✔</span> Open Source Collaboration</li>
</ul>
</div>
{/* Response time / chat mock */}
<div className="glass-card chat-card reveal" data-anim="slide-right" data-delay="120">
<h3 className="chat-card-title"><span aria-hidden="true">💬</span> How I Respond</h3>
<div className="chat-thread" id="chat-thread">
<div className="chat-bubble chat-bubble-client" data-chat-step="1">
<span className="chat-label">Client</span>
<p>Hi, are you available for a new project?</p>
</div>
<div className="chat-typing" id="chat-typing" data-chat-step="2">
<span></span><span></span><span></span>
</div>
<div className="chat-bubble chat-bubble-me" id="chat-reply" data-chat-step="3">
<span className="chat-label">My Reply</span>
<p>Yes! I'd love to hear more about your project.</p>
</div>
</div>
<div className="response-time-footer">
<span aria-hidden="true">⚡</span>
<div>
<strong>Average Response Time</strong>
<span>Within 24 Hours</span>
</div>
</div>
</div>
{/* Map */}
<div className="glass-card map-card reveal" data-anim="zoom" data-delay="160">
<span className="map-pin" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C7.6 2 4 5.6 4 10c0 6 8 12 8 12s8-6 8-12c0-4.4-3.6-8-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"/></svg>
</span>
<div className="map-skeleton" id="map-skeleton" aria-hidden="true"></div>
<iframe
id="map-frame"
className="map-frame"
title="Map showing Peshawar, Pakistan"
src="https://www.google.com/maps?q=Peshawar,Pakistan&output=embed"
loading="lazy"
referrerPolicy="no-referrer-when-downgrade">
</iframe>
</div>
{/* Resume download */}
<div className="resume-cta reveal" data-anim="fade-up">
<a href="/documents/AdilSaeed_CV.pdf" target="_blank" rel="noopener noreferrer" className="btn-glow resume-download-btn magnetic ripple-target">
<span className="btn-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v12" strokeLinecap="round"/><path d="m7 10 5 5 5-5" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 19h16" strokeLinecap="round"/></svg>
</span>
Download Resume
</a>
</div>
{/* Social icons: GitHub, LinkedIn, X, Reddit, Email only */}
<div className="social-section reveal" data-anim="fade-up">
<h3 className="social-title">Find Me Online</h3>
<div className="social-grid" id="social-grid">
<a href="https://github.com/AdilSaeed0347" target="_blank" rel="noopener noreferrer"
className="social-icon magnetic ripple-target" data-tooltip="GitHub" style={{ "--i": 0 } as React.CSSProperties}>
<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.5c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.83-2.35 4.68-4.58 4.92.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
</a>
<a href="https://www.linkedin.com/in/adil-saeed-9b7b51363/" target="_blank" rel="noopener noreferrer"
className="social-icon magnetic ripple-target" data-tooltip="LinkedIn" style={{ "--i": 1 } as React.CSSProperties}>
<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 20h-3.37v-5.8c0-1.38-.03-3.15-1.92-3.15-1.93 0-2.22 1.5-2.22 3.05V20H9.56V8.5h3.24v1.57h.05c.45-.85 1.56-1.75 3.21-1.75 3.43 0 4.06 2.26 4.06 5.2V20Z"/></svg>
</a>
<a href="https://x.com/AdilSaeed1058" target="_blank" rel="noopener noreferrer"
className="social-icon magnetic ripple-target" data-tooltip="X" style={{ "--i": 2 } as React.CSSProperties}>
<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z"/></svg>
</a>
<a href="https://www.reddit.com/u/Real_Option3410/s/lRcOVWgpJI" target="_blank" rel="noopener noreferrer"
className="social-icon magnetic ripple-target" data-tooltip="Reddit" style={{ "--i": 3 } as React.CSSProperties}>
<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0Zm5.01 13.943c.034.211.052.427.052.646 0 2.318-2.703 4.199-6.038 4.199s-6.038-1.881-6.038-4.199c0-.219.018-.435.052-.646a1.635 1.635 0 0 1-.822-1.418 1.635 1.635 0 0 1 1.635-1.635c.44 0 .837.176 1.128.462a7.42 7.42 0 0 1 3.542-1.147l.673-3.164a.36.36 0 0 1 .415-.284l2.21.474a1.11 1.11 0 1 1 .012 1.261l-1.977-.423-.594 2.79a7.42 7.42 0 0 1 3.542 1.147 1.635 1.635 0 0 1 1.128-.462 1.635 1.635 0 0 1 1.635 1.635c0 .615-.34 1.15-.822 1.418ZM8.812 12.24a1.11 1.11 0 1 0 0 2.221 1.11 1.11 0 0 0 0-2.221Zm6.376 0a1.11 1.11 0 1 0 0 2.221 1.11 1.11 0 0 0 0-2.221Zm-5.376 3.943c1.083.72 3.293.72 4.376 0a.24.24 0 0 0-.267-.399c-.94.626-3.902.626-4.842 0a.24.24 0 0 0-.267.399Z"/></svg>
</a>
<a href="mailto:adilahmad0347@gmail.com"
className="social-icon magnetic ripple-target" data-tooltip="Email" style={{ "--i": 4 } as React.CSSProperties}>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 6h16v12H4z" strokeLinejoin="round"/><path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
</a>
</div>
</div>
</div>
{/* ---------- RIGHT COLUMN: FORM ---------- */}
<div className="contact-right">
<div className="glass-card contact-form-container reveal" data-anim="slide-left">
<h2 className="form-title">Send a Message</h2>
<ContactForm />
</div>
</div>
</div>
</div>
</section>
{/* ============================ FAQ ============================ */}
<section className="faq-section">
<div className="container">
<h2 className="section-title reveal" data-anim="fade-up">Frequently Asked Questions</h2>
<Faq />
</div>
</section>
{/* ========================== FINAL CTA ========================== */}
<section className="final-cta-section">
<canvas id="cta-particles" className="cta-particles" aria-hidden="true"></canvas>
<div className="container">
<h2 className="cta-title reveal" data-anim="zoom">Have an idea?</h2>
<p className="cta-subtitle reveal" data-anim="fade-up" data-delay="100">Let's turn it into reality.</p>
<a href="#contact-form" className="btn-glow cta-btn magnetic ripple-target reveal" data-anim="fade-up" data-delay="200">
Start a Conversation
</a>
</div>
</section>
</main>
        <Footer />
      </div>
<button id="back-to-top" className="back-to-top" aria-label="Back to top">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 15 6-6 6 6" strokeLinecap="round" strokeLinejoin="round"/></svg>
</button>
      <ContactEffects />
      <FeedbackWidget />
    </>
  );
}
