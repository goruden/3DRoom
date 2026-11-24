import { describe, it, expect } from "vitest";
import { demo } from "@/buildings/demo/building";
import { pathToWaypoints } from "./waypoints";

describe("pathToWaypoints", () => {
  it("3 points per hop, first is door A", () => {
    const w = pathToWaypoints(demo, ["kitchen", "living", "bedroom"]);
    expect(w.length).toBe(6);
    expect(w[0]).toEqual([3.7, 1.6, 0]);
    expect(w[5]).toEqual([-6, 1.6, 0]);
  });
  it("single room has no waypoints", () => {
    expect(pathToWaypoints(demo, ["living"])).toEqual([]);
  });
});
