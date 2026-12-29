// Server only: shared by the contact and feedback routes.
const hits = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const DAILY_PER_KEY = 3;
const DAILY_TOTAL = 30;
let day = "";
let total = 0;
const daily = new Map<string, number>();

// A speed bump on a warm instance, not a guarantee.
export function tooManyRequests(key: string): boolean {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== day) { day = today; total = 0; daily.clear(); }
  const used = daily.get(key) || 0;
  if (used >= DAILY_PER_KEY || total >= DAILY_TOTAL) return true;
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) { hits.set(key, recent); return true; }
  hits.set(key, [...recent, now]);
  daily.set(key, used + 1);
  total++;
  return false;
}

export const clientIp = (req: Request) => req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";

export const esc = (v: unknown) =>
  String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function readBody(req: Request): Promise<Record<string, unknown>> {
  const body = await req.json().catch(() => null);
  return body && typeof body === "object" ? (body as Record<string, unknown>) : {};
}

export function card(title: string, rows: [string, string][], message: string): string {
  const fields = rows.map(([label, html]) =>
    `<p style="margin:0 0 4px;font-size:12px;color:#64748b;text-transform:uppercase;">${label}</p><p style="margin:0 0 16px;font-size:15px;color:#334155;">${html}</p>`).join("");
  return `<div style="font-family:Segoe UI,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#f1f5f9;">
<div style="background:#0f172a;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0;"><div style="font-size:20px;font-weight:700;">${title}</div>
<div style="font-size:12px;color:#94a3b8;margin-top:4px;">${new Date().toUTCString()}</div></div>
<div style="background:#fff;padding:24px;border-radius:0 0 12px 12px;">${fields}
<div style="background:#f8fafc;border-left:4px solid #3b82f6;padding:16px 20px;font-size:15px;line-height:1.7;color:#334155;">${esc(message).replace(/\n/g, "<br>")}</div></div></div>`;
}

export async function sendEmail(mail: { subject: string; html: string; text: string; reply_to?: string }): Promise<Response> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_RECEIVER_EMAIL;
  if (!apiKey || !to) {
    console.error("RESEND_API_KEY or CONTACT_RECEIVER_EMAIL is not set");
    return fail("Email service is not configured.", 500);
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev", to: [to], ...mail }),
    });
    if (!res.ok) {
      console.error("Resend rejected the email:", res.status, await res.text());
      return fail("Could not send. Please try again.", 502);
    }
    return Response.json({ success: true });
  } catch (err) {
    console.error("email: unexpected error:", err);
    return fail("Something went wrong. Please try again.", 500);
  }
}
