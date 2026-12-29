import type { ReactNode } from "react";

// Renders headings, **bold**, [links](url) and line breaks as React elements (no innerHTML).
// `limit` is the number of visible characters, used for the typing effect.
const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(((?:https?:|mailto:)[^)\s]+)\)/g;

export default function RichText({ text, limit = Infinity }: { text: string; limit?: number }) {
  let left = limit;
  const take = (s: string) => { const out = s.slice(0, Math.max(0, left)); left -= s.length; return out; };

  const inline = (line: string): ReactNode[] => {
    const nodes: ReactNode[] = [];
    let last = 0;
    for (const m of line.matchAll(INLINE)) {
      nodes.push(take(line.slice(last, m.index)));
      if (left > 0) {
        if (m[1]) nodes.push(<strong key={m.index}>{take(m[1])}</strong>);
        else nodes.push(<a key={m.index} href={m[3]} target="_blank" rel="noopener noreferrer" className="chat-link">{take(m[2])}</a>);
      }
      last = m.index + m[0].length;
    }
    nodes.push(take(line.slice(last)));
    return nodes;
  };

  const out: ReactNode[] = [];
  const lines = text.split("\n");
  for (let i = 0; i < lines.length && left > 0; i++) {
    const heading = /^#{1,4}\s+(.*)$/.exec(lines[i]);
    if (heading) {
      out.push(<strong key={i} className="chat-heading">{inline(heading[1])}</strong>);
      while (lines[i + 1] === "") i++;
    } else {
      out.push(<span key={i}>{inline(lines[i])}{i < lines.length - 1 && <br />}</span>);
    }
  }
  return <>{out}</>;
}

export function plainText(text: string): string {
  return text.replace(/^#{1,4}\s+/gm, "").replace(INLINE, (_m, bold, label) => bold ?? label);
}
