import { hasTour } from "./data";
import type { Listing, PropertyType } from "./types";

export interface Filters {
  tourOnly: boolean;
  type: PropertyType | "all";
  maxPrice: number | null;
}

export function filterListings(all: Listing[], f: Filters): Listing[] {
  return all.filter(
    (l) =>
      (!f.tourOnly || hasTour(l)) &&
      (f.type === "all" || l.type === f.type) &&
      (f.maxPrice === null || l.price <= f.maxPrice),
  );
}
