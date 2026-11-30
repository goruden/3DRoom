"use client";
import { useState } from "react";

const input = "glass w-full rounded-xl bg-transparent px-4 py-3 outline-none focus:border-accent-b";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  if (status === "sent") {
    return (
      <div role="status" className="glass rounded-2xl p-8">
        Thanks, your message was sent. We will reply soon.
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form)),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Something went wrong.");
      }
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("idle");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid max-w-xl gap-4">
      <label className="grid gap-1 text-sm">
        <span className="text-muted">Name</span>
        <input required maxLength={100} name="name" autoComplete="name" className={input} />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-muted">Email</span>
        <input required type="email" maxLength={200} name="email" autoComplete="email" className={input} />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-muted">Message</span>
        <textarea required maxLength={4000} name="message" rows={5} className={input} />
      </label>
      {/* honeypot: hidden from users and assistive tech */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}
      <button
        disabled={status === "sending"}
        className="w-fit rounded-full bg-gradient-to-r from-accent-a to-accent-b px-6 py-3 font-medium text-black disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
