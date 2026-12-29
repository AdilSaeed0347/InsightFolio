"use client";
import { useEffect, useRef, useState } from "react";
import { askBot } from "@/lib/chat-api";
import type { ChatMessage } from "@/lib/types";
import BotMessage, { time } from "./BotMessage";
import Suggestions from "./Suggestions";

const STORAGE_KEY = "portfolioChatHistory"; // same key as before, so saved chats carry over
const BLOCKED = /\b(murder|weapons?|bombs?|terrorism|hate|fuck\w*|sex)\b/i;

// Visual polish for the chat window: dark scrollbar, flat icon buttons, round mic and send.
const polish = `
html body #chatbot-container .chat-window { border:1px solid #302c27; border-radius:16px; overflow:hidden; box-shadow:0 18px 48px #0009; }
html body #chatbot-container .chat-messages { scrollbar-width:thin; scrollbar-color:#4a443c transparent; scroll-behavior:auto; }
html body #chatbot-container .header-actions button,
html body #chatbot-container .message-actions .action-btn { background:transparent !important; border:0 !important; box-shadow:none !important; color:#aba398 !important; border-radius:8px; padding:4px 8px; cursor:pointer; }
html body #chatbot-container .header-actions button:hover,
html body #chatbot-container .message-actions .action-btn:hover { background:#f4a2611f !important; color:#f4a261 !important; }
html body #chatbot-container .chat-input-container .mic-btn,
html body #chatbot-container .chat-input-container .send-btn { width:42px; height:42px; flex:0 0 42px; border-radius:50%; border:0; background:#f4a261; color:#11100e; display:inline-flex; align-items:center; justify-content:center; padding:0; cursor:pointer; }
html body #chatbot-container .chat-input-container input:focus { border-color:#f4a261; outline:none; }
html body #chatbot-container .message-actions { display:flex; flex-wrap:wrap; align-items:center; gap:4px; }
html body #chatbot-container .message-actions .action-btn { display:inline-flex; align-items:center; justify-content:center; gap:4px; width:auto !important; min-width:32px; height:32px !important; margin:0; line-height:1; font-size:.95rem; white-space:nowrap; }
html body #chatbot-container .cite-row { flex-basis:100%; margin-top:4px; font-size:.75rem; color:#8f877d; }
html body #chatbot-container button:focus-visible { outline:2px solid #f4a261; outline-offset:2px; }
`;

const newId = () => `msg_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
const makeMessage = (text: string, isUser: boolean, extra: Partial<ChatMessage> = {}): ChatMessage =>
  ({ id: newId(), text, isUser, timestamp: new Date().toISOString(), ...extra });
const welcome = () => makeMessage("Hi! I'm Adil Saeed's AI Assistant. Ask me about his projects, skills, education, or contact information.", false, { isDefaultMessage: true });

interface Recognition { lang: string; start(): void; onstart: () => void; onend: () => void; onresult: (e: { results: { transcript: string }[][] }) => void }

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [popup, setPopup] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [typingId, setTypingId] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);

  const history = useRef<ChatMessage[]>([]);
  const fallbacks = useRef({});
  const sessionId = useRef("");
  const generation = useRef(0); // bumps on reset so a late reply is ignored
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const stick = useRef(true);
  const lastTop = useRef(0);

  const commit = (next: ChatMessage[]) => {
    history.current = next;
    setMessages(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next.slice(-50))); } catch { /* storage blocked */ }
  };

  useEffect(() => {
    sessionId.current = `session_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    let saved: ChatMessage[] = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(parsed)) saved = parsed.slice(-50);
    } catch { /* corrupt history: start fresh */ }
    commit(saved.length ? saved : [welcome()]);
    fetch("/documents/fallback_answers.json").then((r) => (r.ok ? r.json() : {})).then((d) => (fallbacks.current = d)).catch(() => {});
    setCanSpeak("webkitSpeechRecognition" in window || "SpeechRecognition" in window);
    const show = setTimeout(() => setPopup(true), 2000);
    const hide = setTimeout(() => setPopup(false), 8000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  // Follow new text unless the visitor has scrolled up.
  useEffect(() => {
    if (!open) return;
    const el = list.current;
    if (!el) return;
    const observer = new MutationObserver(() => { if (stick.current) el.scrollTop = el.scrollHeight; });
    observer.observe(el, { childList: true, subtree: true, characterData: true });
    el.scrollTop = el.scrollHeight;
    field.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => { observer.disconnect(); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || busy) return;
    if (BLOCKED.test(text)) {
      commit([...history.current, makeMessage("I can only assist with professional questions about Adil's portfolio and work.", false)]);
      return;
    }
    const current = generation.current;
    stick.current = true;
    setInput("");
    setBusy(true);
    setTypingId(null);
    commit([...history.current, makeMessage(text, true)]);
    const reply = await askBot(text, sessionId.current, history.current, fallbacks.current);
    if (current !== generation.current) return;
    const message = makeMessage(reply.answer, false, { metadata: { chunks: reply.retrieved_chunks ?? [] } });
    setTypingId(message.id);
    commit([...history.current, message]);
    setBusy(false);
  };

  const reset = () => {
    generation.current++;
    setBusy(false);
    setTypingId(null);
    commit([welcome()]);
  };

  const speak = () => {
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e) => setInput(e.results[0][0].transcript);
    rec.start();
  };

  const hasText = input.trim() !== "";

  return (
    <div id="chatbot-container">
      <style dangerouslySetInnerHTML={{ __html: polish }} />
      {!open && (
        <div id="chatbot-button" className="chatbot-button" role="button" tabIndex={0} aria-label="Open chat"
          onClick={() => { setOpen(true); setPopup(false); }}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(true))}>💬</div>
      )}
      <div id="chatbot-welcome" className={`welcome-popup${popup && !open ? "" : " hidden"}`}>Ask me about Adil’s work.</div>
      <div id="chat-window" className={`chat-window${open ? "" : " hidden"}`}>
        <div className="chat-header">
          <div className="header-info"><h3>AdilChat</h3></div>
          <div className="header-actions">
            <button className="reset-chat-btn" id="reset-chat" aria-label="Clear conversation" onClick={reset}>🗑️</button>
            <button className="close-chat" id="close-chat" aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
          </div>
        </div>
        <div className="chat-messages" id="chat-messages" ref={list}
          // Any touch, wheel-up or scrollbar drag stops the auto-follow at once.
          onWheel={(e) => { if (e.deltaY < 0) stick.current = false; }}
          onTouchStart={() => { stick.current = false; }}
          onPointerDown={() => { stick.current = false; }}
          onScroll={(e) => {
            const el = e.currentTarget;
            const down = el.scrollTop > lastTop.current;
            lastTop.current = el.scrollTop;
            // Follow again only when the visitor scrolls back down to the bottom.
            if (down && el.scrollHeight - el.scrollTop - el.clientHeight <= 30) stick.current = true;
            else if (!down) stick.current = false;
          }}>
          {messages.map((m, i) => m.isUser ? (
            <div className="message user-message" key={m.id}>
              <div className="message-content">{m.text}</div>
              <div className="message-time">{time(m.timestamp)}</div>
            </div>
          ) : (
            <BotMessage key={m.id} message={m} typing={m.id === typingId} onTyped={() => setTypingId(null)}
              onRegenerate={() => messages[i - 1]?.isUser && send(messages[i - 1].text)} />
          ))}
          {busy && (
            <div className="message bot-message typing-indicator" id="typing-indicator">
              <div className="message-content">
                <div className="typing-animation"><span /><span /><span /></div>
                <span className="typing-text"> Thinking...</span>
              </div>
            </div>
          )}
        </div>
        <Suggestions hidden={messages.some((m) => m.isUser)} onPick={send} />
        <form className="chat-input-container" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <input ref={field} type="text" id="chat-input" placeholder="Type your message..." autoComplete="off" maxLength={500}
            aria-label="Type your message" value={input} onChange={(e) => setInput(e.target.value)} />
          {canSpeak && !hasText && (
            <button type="button" id="micBtn" className={`mic-btn${listening ? " listening" : ""}`} aria-label="Use microphone" onClick={speak}>🎤</button>
          )}
          {(hasText || !canSpeak) && (
            <button type="submit" id="send-btn" className="send-btn" aria-label="Send message" style={{ display: "inline-flex" }} disabled={busy}>➤</button>
          )}
        </form>
      </div>
    </div>
  );
}
