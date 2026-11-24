"use client";
import { useState } from "react";

const input = "glass w-full rounded-xl bg-transparent px-4 py-3 outline-none focus:border-accent-b";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <div className="glass rounded-2xl p-8">Thanks (demo) — lorem ipsum, we will reply soon.</div>;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid max-w-xl gap-4"
    >
      <input required name="name" placeholder="Name" className={input} />
      <input required type="email" name="email" placeholder="Email" className={input} />
      <textarea required name="message" rows={5} placeholder="Message" className={input} />
      <button className="w-fit rounded-full bg-gradient-to-r from-accent-a to-accent-b px-6 py-3 font-medium text-black">
        Send message
      </button>
    </form>
  );
}
