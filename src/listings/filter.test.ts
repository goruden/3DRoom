import { describe, it, expect } from "vitest";
import { listings, getListing, hasTour } from "./data";
import { filterListings, type Filters } from "./filter";
import type { Listing } from "./types";

const all: Filters = { tourOnly: false, type: "all", maxPrice: null };

describe("listings", () => {
  it("has unique ids", () => {
    expect(new Set(listings.map((l) => l.id)).size).toBe(listings.length);
  });
  it("getListing returns undefined for unknown id", () => {
    expect(getListing("nope")).toBeUndefined();
  });
  it("hasTour is false when tour id is not a registered building", () => {
    const ghost: Listing = { ...listings[0], tour: { kind: "3d", id: "ghost", label: "x" } };
    expect(hasTour(ghost)).toBe(false);
  });
});

describe("filterListings", () => {
  it("default filters return everything", () => {
    expect(filterListings(listings, all)).toHaveLength(listings.length);
  });
  it("tourOnly returns exactly the three tour listings", () => {
    const r = filterListings(listings, { ...all, tourOnly: true });
    expect(r.map((l) => l.tour?.kind)).toEqual(["3d", "pano", "pano"]);
  });
  it("type filter keeps only that type", () => {
    const r = filterListings(listings, { ...all, type: "villa" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((l) => l.type === "villa")).toBe(true);
  });
  it("impossible maxPrice returns empty array", () => {
    expect(filterListings(listings, { ...all, maxPrice: 1 })).toEqual([]);
  });
});
