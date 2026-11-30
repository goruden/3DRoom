import type { PanoBuilding } from "./types";
import { sample } from "./sample";
import { photo } from "./photo";

export const panoBuildings: PanoBuilding[] = [sample, photo];

export function getPanoBuilding(id: string): PanoBuilding | undefined {
  return panoBuildings.find((b) => b.id === id);
}
