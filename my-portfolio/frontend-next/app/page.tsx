import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Chatbot from "@/components/chatbot/Chatbot";
import Footer from "@/components/Footer";
import { CopyEmail, Effects, Keyboard } from "@/components/HomeV3";
import Navbar from "@/components/Navbar";
import Styles from "@/components/Styles";
import "./home-v3.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--body" });

export const metadata: Metadata = {
  title: "Adil Saeed | Software Engineer, AI/ML",
  description: "Adil Saeed, software engineer building LLM, RAG and NLP applications.",
};

const EMAIL = "adilahmad0347@gmail.com";
const MEDIUM = "https://medium.com/@adilahmad0347";

const facts = [["3.7 / 4.0", "CGPA, BS Software Engineering"], ["50+", "students trained in ML and NLP"], ["90%", "recall on heart disease model"], ["GIKI", "project intern, 2025"]];
const projects = [
  { name: "InsightFolio", img: "Chatbot.png", text: "A portfolio that answers visitors’ questions, using hybrid retrieval over my profile data.", role: "Project lead in a four-person team", tags: ["FastAPI", "FAISS + BM25", "Groq"], link: "https://github.com/AdilSaeed0347/InsightFolio" },
  { name: "GIKI Prospectus Chatbot", img: "Q&A.png", text: "An English and Urdu RAG chatbot that finds answers in a long university prospectus.", role: "Built during my GIKI internship", tags: ["Python", "FAISS", "Hugging Face"], link: "https://github.com/AdilSaeed0347/GIKI_RAG_CHATBOT" },
  { name: "CardioDiagnosis", img: "Heart.jpeg", text: "Heart disease risk prediction, comparing models by ROC curves and cross-validation.", role: "Applied machine learning", tags: ["Scikit-learn", "Random Forest", "SVM"], link: "https://github.com/AdilSaeed0347/CardioDiagnosis-ML-Project" },
];
const experience = [
  ["2025 – now", "Ambassador", "Institute of Emerging Careers"],
  ["2024 – now", "AI/ML Lead", "Microsoft Learn Student Ambassadors"],
  ["Summer 2025", "Project Intern", "GIKI"],
];
const writing = [
  "When Your RAG Retriever Lies to You: Understanding Corrective RAG (CRAG)",
  "Understanding Hypothetical Retrieval: The Next Step Toward Smarter AI Systems",
  "The Evolution of Retrieval-Augmented Generation (RAG)",
];
const certificates = [
  ["Supervised Machine Learning: Regression and Classification", "ML_cer.png"],
  ["Unsupervised Learning, Recommenders, Reinforcement Learning", "UNsup_cer.png"],
  ["Advanced Learning Algorithms", "Advan_cer.png"],
];

export default function Home() {
  return (
    <>
      <Styles files={["global", "chatbot", "chatbot-extra"]} />
      <div className={`page-wrapper v3 ${display.variable} ${body.variable}`}>
        <Navbar current="/" />
        <div role="main" className="v3-main">
          <header className="v3-hero">
            <div>
              <small><Effects /></small>
              <h1>Adil Saeed</h1>
              <p className="v3-lead">Software engineer building <b>retrieval and language model applications</b>, from the model to the API.</p>
              <div className="v3-actions">
                <a className="v3-btn v3-solid" href="#work">View work</a>
                <a className="v3-btn" href="/documents/AdilSaeed_CV.pdf" target="_blank" rel="noopener">Download resume</a>
                <a href="https://github.com/AdilSaeed0347" target="_blank" rel="noopener">GitHub</a>
                <a href="https://www.linkedin.com/in/adil-saeed-9b7b51363/" target="_blank" rel="noopener">LinkedIn</a>
              </div>
            </div>
            <img className="v3-portrait" src="/documents/adil%20saeed'.png" alt="Adil Saeed" />
          </header>

          <dl className="v3-facts">
            {facts.map(([n, t]) => <div key={t}><dt>{n}</dt><dd>{t}</dd></div>)}
          </dl>

          <section id="work" className="v3-reveal">
            <h2>Selected work</h2>
            <div>
              {projects.map((p) => (
                <article className="v3-project" key={p.name}>
                  <img src={`/documents/${encodeURIComponent(p.img)}`} alt={`${p.name} preview`} loading="lazy" />
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    <small>{p.role}</small>
                    <ul>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    <a href={p.link} target="_blank" rel="noopener">View code →</a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="v3-reveal">
            <h2>Experience</h2>
            <div>{experience.map(([when, role, where]) => <div className="v3-row" key={role}><small>{when}</small><div><h3>{role}</h3><p>{where}</p></div></div>)}</div>
          </section>

          <section className="v3-reveal">
            <h2>Skills</h2>
            <div><Keyboard /></div>
          </section>

          <section className="v3-reveal">
            <h2>Writing</h2>
            <ul className="v3-list">{writing.map((w) => <li key={w}><a href={MEDIUM} target="_blank" rel="noopener">{w}</a></li>)}</ul>
          </section>

          <section className="v3-reveal">
            <h2>Certificates</h2>
            <ul className="v3-list">{certificates.map(([t, f]) => <li key={f}><a href={`/documents/${f}`} target="_blank" rel="noopener">{t}</a></li>)}</ul>
          </section>

          <section className="v3-reveal">
            <h2>Contact</h2>
            <div>
              <h3>Have a role or a project in mind?</h3>
              <p>Email me and tell me what you are building.</p>
              <div className="v3-actions">
                <a className="v3-btn v3-solid" href={`mailto:${EMAIL}`}>Email me</a>
                <CopyEmail email={EMAIL} />
              </div>
            </div>
          </section>
        </div>
        <Chatbot />
        <Footer />
      </div>
    </>
  );
}
