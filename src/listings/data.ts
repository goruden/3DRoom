import { getBuilding } from "@/buildings/registry";
import { getPanoBuilding } from "@/buildings/pano/registry";
import type { Listing } from "./types";

export const listings: Listing[] = [
  { id: "aurora-loft", title: "Aurora Loft", price: 420000, beds: 2, baths: 1, area: 96, location: "Lorem District, Ipsum City", type: "loft", tour: { kind: "3d", id: "demo", label: "3D model" }, gradient: ["#7c3aed", "#06b6d4"] },
  { id: "nova-residence", title: "Nova Residence", price: 685000, beds: 3, baths: 2, area: 142, location: "Dolor Heights", type: "apartment", tour: { kind: "pano", id: "photo", label: "360° real photos" }, gradient: ["#ec4899", "#8b5cf6"] },
  { id: "helix-villa", title: "Helix Villa", price: 1250000, beds: 5, baths: 4, area: 380, location: "Sit Amet Hills", type: "villa", tour: { kind: "pano", id: "sample", label: "360° sample" }, gradient: ["#06b6d4", "#22c55e"] },
  { id: "quantum-house", title: "Quantum House", price: 540000, beds: 4, baths: 3, area: 210, location: "Consectetur Park", type: "house", gradient: ["#f59e0b", "#ef4444"] },
  { id: "zenith-apartment", title: "Zenith Apartment", price: 310000, beds: 1, baths: 1, area: 58, location: "Adipiscing Quarter", type: "apartment", gradient: ["#3b82f6", "#a855f7"] },
  { id: "lumen-villa", title: "Lumen Villa", price: 980000, beds: 4, baths: 3, area: 320, location: "Elit Bay", type: "villa", gradient: ["#14b8a6", "#6366f1"] },
  { id: "orbit-loft", title: "Orbit Loft", price: 395000, beds: 2, baths: 2, area: 88, location: "Tempor Docks", type: "loft", gradient: ["#f43f5e", "#f59e0b"] },
  { id: "pulse-house", title: "Pulse House", price: 720000, beds: 4, baths: 2, area: 185, location: "Incididunt Grove", type: "house", gradient: ["#10b981", "#3b82f6"] },
];

export function getListing(id: string): Listing | undefined {
  return listings.find((l) => l.id === id);
}

/** true only if the listing's tour resolves to a registered building */
export function hasTour(l: Listing): boolean {
  if (!l.tour) return false;
  return l.tour.kind === "3d" ? !!getBuilding(l.tour.id) : !!getPanoBuilding(l.tour.id);
}
