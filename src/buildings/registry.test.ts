import { describe, it, expect } from "vitest";
import { buildings, getBuilding } from "./registry";

describe("registry", () => {
  it("finds demo with 3 rooms", () => {
    expect(getBuilding("demo")?.rooms.length).toBe(3);
  });
  it("returns undefined for unknown id", () => {
    expect(getBuilding("nope")).toBeUndefined();
  });
  it("connections reference existing rooms", () => {
    for (const b of buildings) {
      const ids = new Set(b.rooms.map((r) => r.id));
      for (const c of b.connections) {
        expect(ids.has(c.a.room)).toBe(true);
        expect(ids.has(c.b.room)).toBe(true);
      }
    }
  });
});
