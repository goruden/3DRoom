import type { Building } from "./types";
import { demo } from "./demo/building";

export const buildings: Building[] = [demo];

export function getBuilding(id: string): Building | undefined {
  return buildings.find((b) => b.id === id);
}
