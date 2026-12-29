import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Styles from "@/components/Styles";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.name} | Adil Saeed`, description: p.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <Styles files={["global", "work"]} />
      <div className="page-wrapper">
        <Navbar current="/projects" />
        <main className="wk wk-case">
          <a className="wk-back" href="/projects">← All projects</a>
          <p className="wk-kind">{p.kind}{p.status && <em>{p.status}</em>}</p>
          <h1 style={{ viewTransitionName: `wk-${p.slug}` }}>{p.name}</h1>
          <p className="wk-lead">{p.summary}</p>
          <ul className="wk-tags">
            {p.skills.map((s) => <li key={s}><a href={`/projects?skill=${encodeURIComponent(s)}`}>{s}</a></li>)}
          </ul>
          {(p.links.length > 0 || p.note) && (
            <p className="wk-links">
              {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label} ↗</a>)}
              {p.note && <span>{p.note}</span>}
            </p>
          )}

          <div className="wk-two">
            <section><h2>Problem</h2><p>{p.problem}</p></section>
            <section><h2>Solution</h2><p>{p.solution}</p></section>
          </div>

          <section>
            <h2>How it flows</h2>
            <ol className="wk-flow">{p.flow.map((f) => <li key={f}>{f}</li>)}</ol>
          </section>

          <section>
            <h2>Implementation</h2>
            <ul className="wk-details">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </section>

          {p.results && (
            <section>
              <h2>Model comparison (test R²)</h2>
              <ul className="wk-bars">
                {p.results.map((r) => (
                  <li key={r.label}><span>{r.label}</span><i style={{ width: `${r.value * 100}%` }} /><b>{r.value.toFixed(3)}</b></li>
                ))}
              </ul>
            </section>
          )}

          {p.gallery && (
            <section>
              <h2>From the repository</h2>
              <div className="wk-gallery">
                {p.gallery.map((g) => (
                  <figure key={g.src}>
                    <a href={g.src} target="_blank" rel="noopener"><img src={g.src} alt={g.alt} loading="lazy" /></a>
                    <figcaption>{g.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <a className="wk-next" href={`/projects/${next.slug}`}><span>Next project</span><strong>{next.name} →</strong></a>
        </main>
        <Footer />
      </div>
    </>
  );
}
