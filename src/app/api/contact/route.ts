import { parseContact } from "@/lib/contact";

const MAX_BYTES = 10_000;

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return Response.json({ error: "Message too large." }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseContact(body);
  if (!parsed.ok) return Response.json({ error: parsed.error }, { status: 400 });
  // Honeypot hit: pretend success so bots learn nothing.
  if (parsed.spam) return Response.json({ ok: true });

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    console.error("CONTACT_WEBHOOK_URL is not set; contact message dropped");
    return Response.json({ error: "Contact is temporarily unavailable." }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...parsed.data, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  } catch (err) {
    console.error("contact webhook failed", err);
    return Response.json({ error: "Could not send your message. Please try again." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
