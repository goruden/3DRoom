import type { Building, Vec3 } from "@/buildings/types";

/** For each hop: door anchor in room A, door anchor in room B, spawn of room B. */
export function pathToWaypoints(b: Building, roomPath: string[]): Vec3[] {
  const out: Vec3[] = [];
  for (let i = 0; i < roomPath.length - 1; i++) {
    const from = roomPath[i];
    const to = roomPath[i + 1];
    const c = b.connections.find(
      (c) => (c.a.room === from && c.b.room === to) || (c.b.room === from && c.a.room === to),
    );
    if (!c) throw new Error(`no connection ${from} -> ${to}`);
    const [sideA, sideB] = c.a.room === from ? [c.a, c.b] : [c.b, c.a];
    const spawn = b.rooms.find((r) => r.id === to)!.spawn;
    out.push(sideA.doorPos, sideB.doorPos, spawn);
  }
  return out;
}
