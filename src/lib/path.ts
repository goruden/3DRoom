import type { Building } from "@/buildings/types";

export function findRoomPath(b: Building, from: string, to: string): string[] | null {
  const ids = new Set(b.rooms.map((r) => r.id));
  if (!ids.has(from) || !ids.has(to)) return null;
  const prev = new Map<string, string | null>([[from, null]]);
  const queue = [from];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur === to) break;
    for (const c of b.connections) {
      const next = c.a.room === cur ? c.b.room : c.b.room === cur ? c.a.room : null;
      if (next && !prev.has(next)) {
        prev.set(next, cur);
        queue.push(next);
      }
    }
  }
  if (!prev.has(to)) return null;
  const path: string[] = [];
  for (let n: string | null = to; n; n = prev.get(n) ?? null) path.unshift(n);
  return path;
}
