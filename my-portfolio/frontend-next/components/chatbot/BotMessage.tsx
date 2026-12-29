"use client";
import { useEffect, useRef, useState } from "react";
import type { ChatMessage } from "@/lib/types";
import RichText, { plainText } from "./RichText";

export const time = (iso: string) => new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

export default function BotMessage({ message, typing, onTyped, onRegenerate }: {
  message: ChatMessage;
  typing: boolean;
  onTyped: () => void;
  onRegenerate: () => void;
}) {
  const [shown, setShown] = useState(typing ? 0 : Infinity);
  const [copied, setCopied] = useState(false);
  const [sources, setSources] = useState(false);
  const done = useRef(onTyped);
  done.current = onTyped;
  // Citations show section names only, never the raw text or scores.
  const cited = [...new Set((message.metadata?.chunks ?? [])
    .map((c) => (c.source ?? "").replace(/[*#]/g, "").trim())
    .filter((s) => s && !/adilchat|assistant/i.test(s)))].slice(0, 3);

  useEffect(() => {
    if (!typing) { setShown(Infinity); return; }
    let n = 0;
    const id = setInterval(() => {
      n += 3;
      setShown(n);
      if (n >= message.text.length) { clearInterval(id); done.current(); }
    }, 15);
    return () => clearInterval(id);
  }, [typing, message.text]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plainText(message.text));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Copy failed:", e);
    }
  };

  return (
    <div className="message bot-message">
      <div className="message-content"><RichText text={message.text} limit={shown} /></div>
      {!message.isDefaultMessage && (
        <div className="message-actions">
          <button className={`action-btn copy-btn${copied ? " copied" : ""}`} title="Copy message" onClick={copy}>{copied ? "✓" : "⧉"}</button>
          <button className="action-btn regenerate-btn" title="Regenerate response" onClick={onRegenerate}>🔄</button>
          {cited.length > 0 && (
            <button className="action-btn sources-btn" title="Sources" aria-expanded={sources} onClick={() => setSources(!sources)}>📎 {cited.length}</button>
          )}
          {sources && <div className="cite-row">{cited.join(" · ")}</div>}
        </div>
      )}
      <div className="message-time">{time(message.timestamp)}</div>
    </div>
  );
}
