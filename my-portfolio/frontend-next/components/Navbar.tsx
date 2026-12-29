"use client";
import { useEffect, useState } from "react";

const LINKS = [["/", "Home"], ["/about", "About"], ["/projects", "Projects"], ["/contact", "Contact"]] as const;

export default function Navbar({ current }: { current: (typeof LINKS)[number][0] }) {
  const [open, setOpen] = useState(false);
  const active = open ? " active" : "";
  const logo = (
    <>
      <img src="/documents/logo.png" alt="" className="nav-logo-icon" />
      <span className="nav-logo-text">InsightFolio</span>
    </>
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 768 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <h2 className="nav-logo">
            {current === "/" ? logo : <a href="/" aria-label="Go to Home">{logo}</a>}
          </h2>
          <button className={`hamburger${active}`} aria-label="Toggle navigation menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
          <ul className={`nav-links${active}`}>
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href} className={href === current ? "active" : undefined} aria-current={href === current ? "page" : undefined} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className={`menu-overlay${active}`} onClick={() => setOpen(false)} />
    </>
  );
}
