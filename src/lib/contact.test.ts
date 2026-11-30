import { describe, it, expect } from "vitest";
import { parseContact } from "./contact";

const good = { name: "Ann", email: "ann@example.com", message: "Hi" };

describe("parseContact", () => {
  it("accepts valid input and trims", () => {
    const r = parseContact({ ...good, name: "  Ann " });
    expect(r).toEqual({ ok: true, data: good, spam: false });
  });
  it("rejects non-objects", () => {
    expect(parseContact(null).ok).toBe(false);
    expect(parseContact("x").ok).toBe(false);
  });
  it("rejects bad email, empty name, empty or huge message", () => {
    expect(parseContact({ ...good, email: "nope" }).ok).toBe(false);
    expect(parseContact({ ...good, name: " " }).ok).toBe(false);
    expect(parseContact({ ...good, message: "" }).ok).toBe(false);
    expect(parseContact({ ...good, message: "x".repeat(4001) }).ok).toBe(false);
  });
  it("flags honeypot as spam", () => {
    const r = parseContact({ ...good, website: "http://spam" });
    expect(r.ok && r.spam).toBe(true);
  });
});
