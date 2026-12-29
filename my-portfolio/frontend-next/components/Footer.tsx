const css = `
html body .site-foot { --line:#302c27; --mute:#aba398; --ink:#f3eee6; --accent:#f4a261; background:#0c0b0a; border-top:1px solid var(--line); margin-top:auto; padding:56px 24px 28px; font-size:.95rem; line-height:1.6; text-align:left; }
html body .site-foot * { margin:0; padding:0; box-sizing:border-box; }
html body .site-foot-inner { max-width:1040px; margin:0 auto; }
html body .site-foot-grid { display:grid; grid-template-columns:2fr 1fr 1fr; gap:40px; padding-bottom:40px; }
html body .site-foot p { color:var(--mute); max-width:42ch; }
html body .site-foot .site-foot-name { color:var(--ink); font-size:1.5rem; font-weight:700; margin-bottom:6px; }
html body .site-foot h2 { color:var(--ink); font-size:.95rem; font-weight:700; margin-bottom:12px; text-align:left; }
html body .site-foot h2::after, html body .site-foot h2::before { content:none; }
html body .site-foot ul { list-style:none; }
html body .site-foot li a { display:inline-block; padding:5px 0; color:var(--mute); text-decoration:none; transition:color .2s, translate .2s; }
html body .site-foot li a:hover { color:var(--accent); translate:3px 0; }
html body .site-foot a:focus-visible { outline:2px solid var(--accent); outline-offset:3px; }
html body .site-foot-base { display:flex; flex-wrap:wrap; gap:12px; justify-content:space-between; border-top:1px solid var(--line); padding-top:20px; padding-right:72px; color:var(--mute); font-size:.85rem; }
html body .site-foot-base a { color:var(--mute); text-decoration:none; }
html body .site-foot-base a:hover { color:var(--accent); }
@media (max-width:700px) { html body .site-foot-grid { grid-template-columns:1fr 1fr; gap:32px 24px; } html body .site-foot-about { grid-column:1 / -1; } html body .site-foot-base { padding-right:0; padding-bottom:64px; } }
@media (prefers-reduced-motion:reduce) { html body .site-foot li a { transition:none; } }
`;

const pages = [["/", "Home"], ["/about", "About"], ["/projects", "Projects"], ["/contact", "Contact"]];
const profiles = [["https://github.com/AdilSaeed0347", "GitHub"], ["https://www.linkedin.com/in/adil-saeed-9b7b51363/", "LinkedIn"], ["https://medium.com/@adilahmad0347", "Medium"], ["https://x.com/AdilSaeed1058", "X"]];

export default function Footer() {
  return (
    <div id="footer-container">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <footer className="site-foot">
        <div className="site-foot-inner">
          <div className="site-foot-grid">
            <div className="site-foot-about">
              <p className="site-foot-name">Adil Saeed</p>
              <p>Software Engineer · AI/ML</p>
              <p>Peshawar, Pakistan · UTC+5</p>
            </div>
            <nav aria-label="Footer pages">
              <h2>Pages</h2>
              <ul>
                {pages.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
                <li><a href="/documents/AdilSaeed_CV.pdf" target="_blank" rel="noopener">Resume</a></li>
              </ul>
            </nav>
            <nav aria-label="Profiles">
              <h2>Elsewhere</h2>
              <ul>{profiles.map(([href, label]) => <li key={href}><a href={href} target="_blank" rel="noopener">{label}</a></li>)}</ul>
            </nav>
          </div>
          <div className="site-foot-base">
            <span>© 2026 Adil Saeed. All rights reserved.</span>
            <a href="#">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
