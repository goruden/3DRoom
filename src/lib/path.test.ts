import { describe, it, expect } from "vitest";
import { demo } from "@/buildings/demo/building";
import { findRoomPath } from "./path";

describe("findRoomPath", () => {
  it("kitchen to bedroom goes via living", () => {
    expect(findRoomPath(demo, "kitchen", "bedroom")).toEqual(["kitchen", "living", "bedroom"]);
  });
  it("same room", () => {
    expect(findRoomPath(demo, "living", "living")).toEqual(["living"]);
  });
  it("unreachable / unknown is null", () => {
    const b = { ...demo, connections: [demo.connections[0]] };
    expect(findRoomPath(b, "living", "bedroom")).toBeNull();
    expect(findRoomPath(demo, "living", "nope")).toBeNull();
  });
});
