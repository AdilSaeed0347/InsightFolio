import { card, clientIp, esc, fail, readBody, sendEmail, tooManyRequests } from "@/lib/email";

export async function POST(req: Request) {
  const body = await readBody(req);
  if (body.website) return Response.json({ success: true });
  if (tooManyRequests(`contact:${clientIp(req)}`)) return fail("Too many requests. Please try again later.", 429);

  const name = String(body.name || "").trim().slice(0, 100);
  const email = String(body.email || "").trim().slice(0, 200);
  const subject = String(body.subject || "").trim().slice(0, 150) || "Portfolio Contact";
  const message = String(body.message || "").trim();

  if (!name || !email || !message) return fail("Please fill in all fields.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email.", 400);
  if (message.length < 10 || message.length > 2000) return fail("Message must be 10 to 2000 characters.", 400);

  return sendEmail({
    reply_to: email,
    subject: `[Portfolio] ${subject} — from ${name}`,
    html: card("New Portfolio Message", [["From", `${esc(name)}<br><a href="mailto:${esc(email)}">${esc(email)}</a>`], ["Subject", esc(subject)]], message),
    text: `New contact form submission\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
  });
}
