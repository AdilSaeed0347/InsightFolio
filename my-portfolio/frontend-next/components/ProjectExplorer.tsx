"use client";
import { useEffect, useState } from "react";
import { projects, skills } from "@/lib/projects";

export default function ProjectExplorer() {
  const [skill, setSkill] = useState<string | null>(null);

  // The chosen skill lives in the address (?skill=RAG), so it can be shared and survives Back.
  useEffect(() => {
    const read = () => {
      const s = new URLSearchParams(window.location.search).get("skill");
      setSkill(skills.some((k) => k.name === s) ? s : null);
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  function choose(next: string | null) {
    setSkill(next);
    window.history.replaceState(null, "", next ? `?skill=${encodeURIComponent(next)}` : window.location.pathname);
  }

  const shown = skill ? projects.filter((p) => p.skills.includes(skill)) : projects;

  return (
    <>
      <div className="wk-filter" role="group" aria-label="Filter projects by skill">
        <button type="button" aria-pressed={!skill} onClick={() => choose(null)}>All <span>{projects.length}</span></button>
        {skills.map((s) => (
          <button type="button" key={s.name} aria-pressed={skill === s.name} onClick={() => choose(skill === s.name ? null : s.name)}>
            {s.name} <span>{s.count}</span>
          </button>
        ))}
      </div>
      <p className="wk-count" aria-live="polite">
        {skill ? `${shown.length} ${shown.length === 1 ? "project uses" : "projects use"} ${skill}` : `${shown.length} selected projects`}
      </p>
      <ol className="wk-list">
        {shown.map((p, i) => (
          <li key={p.slug} className="wk-row" style={{ animationDelay: `${i * 70}ms` }}>
            <div>
              <p className="wk-kind">{p.kind}{p.status && <em>{p.status}</em>}</p>
              <h2 style={{ viewTransitionName: `wk-${p.slug}` }}><a className="wk-stretch" href={`/projects/${p.slug}`}>{p.name}</a></h2>
              <p>{p.summary}</p>
              <ul className="wk-tags">{p.skills.map((s) => <li key={s} className={s === skill ? "on" : undefined}>{s}</li>)}</ul>
            </div>
            <ol className="wk-mini" aria-hidden="true">{p.flow.map((f) => <li key={f}>{f}</li>)}</ol>
          </li>
        ))}
      </ol>
    </>
  );
}
