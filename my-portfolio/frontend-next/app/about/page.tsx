import type { Metadata } from "next";
import AboutEffects from "@/components/AboutEffects";
import FeedbackWidget from "@/components/FeedbackWidget";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Styles from "@/components/Styles";

export const metadata: Metadata = { title: "About - Adil Saeed | AI Engineer" };

export default function About() {
  return (
    <>
      <Styles files={["global", "about", "chatbot"]} />
      <div className="page-wrapper">
        <Navbar current="/about" />
<main>
<section className="about-details">
<div className="container">
<h2>About Me</h2>
<div className="action-buttons">
<div className="hire-wrapper">
<button className="btn-primary hire-btn" type="button" aria-expanded="false" aria-controls="hire-options">
Hire Me
</button>
<div className="hire-options" id="hire-options">
<a href="mailto:adilahmad0347@gmail.com?subject=Hiring%20Inquiry" className="hire-option" data-tooltip="Fast response guaranteed! Direct email communication">📧 Email for Job Offer</a>
<a href="https://calendly.com/adil-hire" target="_blank" rel="noopener noreferrer" className="hire-option" data-tooltip="Book a convenient time slot for interview or discussion">📅 Schedule a Call</a>
<a href="/contact" className="hire-option" data-tooltip="Perfect for project-based work and collaborations">🤝 Freelance Collaboration</a>
</div>
</div>
<a href="/documents/AdilSaeed_CV.pdf" className="btn-primary resume-btn" target="_blank" rel="noopener noreferrer">My Resume</a>
</div>
<div className="about-text">
<p>I'm <b>Adil Saeed</b>, a Software Engineering student at IMSciences Peshawar, driven by a passion for Artificial Intelligence, Machine Learning, Deep Learning, NLP, Computer Vision, and Large Language Models. My journey includes hands-on experience from the GIKI ML → LLM Bootcamp 2025 and a visit to SkyElectric, inspiring me to tackle real-world challenges with innovative solutions.</p>
</div>
{/* Professional Highlights */}
<div className="about-section about-highlights reveal-group">
<div className="highlight-card reveal">
<span className="highlight-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 8.5 12 4l10 4.5-10 4.5-10-4.5Z" strokeLinejoin="round"/><path d="M6 10.6v4.9c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-4.9" strokeLinecap="round"/><path d="M20 9v6" strokeLinecap="round"/></svg>
</span>
<h4>Software Engineering Student</h4>
<p>IMSciences, Peshawar</p>
</div>
<div className="highlight-card reveal">
<span className="highlight-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" strokeLinecap="round"/></svg>
</span>
<h4>AI Engineer</h4>
<p>ML, deep learning &amp; LLM systems</p>
</div>
<div className="highlight-card reveal">
<span className="highlight-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8" r="4.5"/><path d="M8.2 12 6.5 20l5.5-2.8L17.5 20l-1.7-8" strokeLinecap="round" strokeLinejoin="round"/></svg>
</span>
<h4>GIKI ML → LLM Bootcamp</h4>
<p>2025 cohort</p>
</div>
<div className="highlight-card reveal">
<span className="highlight-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 20V10l8-6 8 6v10" strokeLinejoin="round" strokeLinecap="round"/><path d="M9 20v-6h6v6" strokeLinejoin="round"/></svg>
</span>
<h4>Building AI Applications</h4>
<p>RAG pipelines &amp; agentic systems</p>
</div>
<div className="highlight-card reveal">
<span className="highlight-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="m14.5 9.5-2 5-5 2 2-5 5-2Z" strokeLinejoin="round"/></svg>
</span>
<h4>Open to AI Opportunities</h4>
<p>Research &amp; engineering roles</p>
</div>
</div>
{/* Development Workflow */}
<div className="about-section about-workflow">
<div className="section-heading reveal">
<span className="section-eyebrow">Process</span>
<h3>How I Build AI Systems</h3>
<p className="section-subtitle">A consistent process for turning an ambiguous problem into a working, reliable system.</p>
</div>
<ol className="workflow-timeline">
<li className="workflow-step" data-step="01">
<span className="workflow-index">01</span>
<span className="workflow-dot"></span>
<span className="workflow-label">Understand Problem</span>
</li>
<li className="workflow-step" data-step="02">
<span className="workflow-index">02</span>
<span className="workflow-dot"></span>
<span className="workflow-label">Research</span>
</li>
<li className="workflow-step" data-step="03">
<span className="workflow-index">03</span>
<span className="workflow-dot"></span>
<span className="workflow-label">Design Solution</span>
</li>
<li className="workflow-step" data-step="04">
<span className="workflow-index">04</span>
<span className="workflow-dot"></span>
<span className="workflow-label">Build</span>
</li>
<li className="workflow-step" data-step="05">
<span className="workflow-index">05</span>
<span className="workflow-dot"></span>
<span className="workflow-label">Evaluate</span>
</li>
<li className="workflow-step" data-step="06">
<span className="workflow-index">06</span>
<span className="workflow-dot"></span>
<span className="workflow-label">Deploy</span>
</li>
<li className="workflow-step" data-step="07">
<span className="workflow-index">07</span>
<span className="workflow-dot"></span>
<span className="workflow-label">Improve</span>
</li>
</ol>
</div>
{/* Engineering Principles */}
<div className="about-section about-principles">
<div className="section-heading reveal">
<span className="section-eyebrow">Principles</span>
<h3>Engineering Principles</h3>
</div>
<div className="principles-grid reveal-group">
<div className="principle-card reveal">
<span className="principle-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="0.6" fill="currentColor"/></svg>
</span>
<h4>Problem First</h4>
<p>Every system starts from a clearly defined problem, not a stack of tools.</p>
</div>
<div className="principle-card reveal">
<span className="principle-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 19V13M9.5 19V9M15 19V6M20 19v-8" strokeLinecap="round"/></svg>
</span>
<h4>Scalable Thinking</h4>
<p>Solutions are designed to grow well beyond the first working version.</p>
</div>
<div className="principle-card reveal">
<span className="principle-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" strokeLinecap="round"/><path d="M18 4v3.2h-3.2M6 20v-3.2h3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
</span>
<h4>Continuous Learning</h4>
<p>Every project is an opportunity to understand a system one layer deeper.</p>
</div>
<div className="principle-card reveal">
<span className="principle-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 4h6l1 3h3v3l-3 1v6l3 1v3h-3l-1 3H9l-1-3H5v-3l3-1v-6L5 7V4h3l1-3Z" strokeLinejoin="round"/></svg>
</span>
<h4>Clean Engineering</h4>
<p>Readable, maintainable code matters as much as accuracy.</p>
</div>
</div>
</div>
{/* Toolkit (replaces previous skill cards) */}
<div className="about-section about-toolkit">
<div className="section-heading reveal">
<span className="section-eyebrow">Toolkit</span>
<h3>Technologies I Work With</h3>
</div>
<div className="toolkit-grid reveal-group">
<div className="toolkit-category reveal">
<h4>Languages</h4>
<div className="toolkit-tags">
<span className="toolkit-tag">Python</span>
<span className="toolkit-tag">JavaScript</span>
<span className="toolkit-tag">SQL</span>
</div>
</div>
<div className="toolkit-category reveal">
<h4>AI &amp; Machine Learning</h4>
<div className="toolkit-tags">
<span className="toolkit-tag">PyTorch</span>
<span className="toolkit-tag">TensorFlow</span>
<span className="toolkit-tag">Scikit-learn</span>
<span className="toolkit-tag">OpenCV</span>
</div>
</div>
<div className="toolkit-category reveal">
<h4>LLM Stack</h4>
<div className="toolkit-tags">
<span className="toolkit-tag">LangChain</span>
<span className="toolkit-tag">Hugging Face</span>
<span className="toolkit-tag">OpenAI API</span>
<span className="toolkit-tag">FAISS</span>
</div>
</div>
<div className="toolkit-category reveal">
<h4>Backend &amp; Deployment</h4>
<div className="toolkit-tags">
<span className="toolkit-tag">FastAPI</span>
<span className="toolkit-tag">Flask</span>
<span className="toolkit-tag">Docker</span>
<span className="toolkit-tag">Git</span>
</div>
</div>
</div>
</div>
{/* Current Mission */}
<div className="about-section about-mission reveal">
<div className="mission-card">
<span className="mission-icon" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>
</span>
<div>
<h4>Current Mission</h4>
<p>My current focus is building practical AI systems — combining modern machine learning, large language models, and agentic workflows to solve real problems, like the legal research assistant I'm developing for my final year project.</p>
</div>
</div>
</div>
{/* AI Ecosystem */}
<div className="about-section about-ecosystem">
<div className="section-heading reveal">
<span className="section-eyebrow">Currently Exploring</span>
<h3>AI Ecosystem I'm Exploring</h3>
</div>
<div className="ecosystem-chips reveal-group">
<span className="ecosystem-chip reveal">Agentic AI</span>
<span className="ecosystem-chip reveal">LangGraph</span>
<span className="ecosystem-chip reveal">Model Context Protocol (MCP)</span>
<span className="ecosystem-chip reveal">MLOps</span>
<span className="ecosystem-chip reveal">Model Evaluation</span>
<span className="ecosystem-chip reveal">AI Infrastructure</span>
</div>
</div>
{/* Learning Philosophy */}
<div className="about-section about-philosophy reveal">
<p><span className="philosophy-mark">“</span>I believe learning happens by building practical systems, experimenting continuously, and improving through real-world projects — not just studying theory in isolation.</p>
</div>
</div>
</section>
</main>
      </div>
      <Footer />
      <AboutEffects />
      <FeedbackWidget />
    </>
  );
}
