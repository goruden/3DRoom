export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns cleaned input, or an error string. `website` is a honeypot field. */
export function parseContact(body: unknown): { ok: true; data: ContactInput; spam: boolean } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) return { ok: false, error: "Invalid request." };
  const b = body as Record<string, unknown>;
  const name = typeof b.name === "string" ? b.name.trim() : "";
  const email = typeof b.email === "string" ? b.email.trim() : "";
  const message = typeof b.message === "string" ? b.message.trim() : "";
  if (!name || name.length > 100) return { ok: false, error: "Please enter your name." };
  if (!EMAIL.test(email) || email.length > 200) return { ok: false, error: "Please enter a valid email." };
  if (!message || message.length > 4000) return { ok: false, error: "Please enter a message (max 4000 characters)." };
  const spam = typeof b.website === "string" && b.website.length > 0;
  return { ok: true, data: { name, email, message }, spam };
}
