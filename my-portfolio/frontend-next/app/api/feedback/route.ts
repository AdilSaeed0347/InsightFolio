import { card, clientIp, esc, fail, readBody, sendEmail, tooManyRequests } from "@/lib/email";

export async function POST(req: Request) {
  const body = await readBody(req);
  if (body.website) return Response.json({ success: true });
  if (tooManyRequests(`feedback:${clientIp(req)}`)) return fail("Too many requests. Please try again later.", 429);

  const rating = Number(body.rating);
  const feedback = String(body.feedback || "").trim();
  const name = String(body.name || "").trim().slice(0, 80) || "Anonymous";

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return fail("Rating must be between 1 and 5.", 400);
  if (!feedback || feedback.length > 300) return fail("Feedback must be 1 to 300 characters.", 400);

  return sendEmail({
    subject: `[Portfolio Feedback] ${rating}★ from ${name}`,
    html: card("New Portfolio Feedback", [["From", esc(name)], ["Rating", `${"★".repeat(rating)}${"☆".repeat(5 - rating)} (${rating}/5)`]], feedback),
    text: `New portfolio feedback\n\nName: ${name}\nRating: ${rating}/5\n\n${feedback}`,
  });
}
