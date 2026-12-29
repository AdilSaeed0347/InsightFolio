import type { BotReply, ChatMessage } from "./types";

const URL_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";

type Fallbacks = Record<string, { triggers: string[]; answer: string }>;

export function offlineAnswer(query: string, data: Fallbacks): BotReply {
  const q = query.toLowerCase();
  let best: string | null = null;
  let bestScore = 0;
  for (const entry of Object.values(data)) {
    const score = entry.triggers.reduce((s, t) => (q.includes(t) ? s + t.split(" ").length : s), 0);
    if (score > bestScore) { bestScore = score; best = entry.answer; }
  }
  if (!best) return { answer: "I'm currently offline and couldn't match that question. Try asking about Adil's skills, projects, education, experience, certifications, or contact info." };
  return {
    answer: `${best}\n\n(Offline mode — full responses resume once the server reconnects.)`,
    retrieved_chunks: [{ content: best, score: Math.min(1, bestScore / 4) }],
  };
}

export async function askBot(query: string, sessionId: string, history: ChatMessage[], fallbacks: Fallbacks): Promise<BotReply> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(`${URL_BASE}/api/v1/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        query,
        language: /[\u0600-\u06FF]/.test(query) ? "ur" : "en",
        session_id: sessionId,
        timestamp: new Date().toISOString(),
        conversation_history: history.slice(-10).map((m) => ({ role: m.isUser ? "user" : "assistant", content: m.text, timestamp: m.timestamp })),
      }),
    });
    if (res.status === 429) return { answer: "You have reached today's question limit. Please try again tomorrow or use the contact page." };
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as BotReply;
  } catch (err) {
    console.error("Backend connection error, using offline fallback:", err);
    return offlineAnswer(query, fallbacks);
  } finally {
    clearTimeout(timer);
  }
}
