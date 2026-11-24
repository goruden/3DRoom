"use client";
import { useState } from "react";
import type { Building } from "@/buildings/types";
import { useNav } from "@/lib/store";

export function Minimap({ building }: { building: Building }) {
  const [open, setOpen] = useState(false);
  const currentRoom = useNav((s) => s.currentRoom);
  const target = useNav((s) => s.target);
  const goTo = useNav((s) => s.goTo);
  const pos = (id: string) => building.rooms.find((r) => r.id === id)!.mapPos;

  return (
    <div
      className={`absolute left-4 top-4 rounded-xl bg-slate-900/80 p-2 text-white shadow-lg transition-all duration-300 ${
        open ? "h-56 w-80 opacity-100" : "h-28 w-40 opacity-15"
      }`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={() => setOpen(true)}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        {building.connections.map((c, i) => (
          <line key={i} x1={pos(c.a.room).x} y1={pos(c.a.room).y} x2={pos(c.b.room).x} y2={pos(c.b.room).y} stroke="#94a3b8" strokeWidth={1.5} />
        ))}
        {building.rooms.map((r) => {
          const here = r.id === currentRoom;
          return (
            <g key={r.id} onClick={(e) => { if (open) { e.stopPropagation(); goTo(r.id); } }} className={open ? "cursor-pointer" : ""}>
              <circle cx={r.mapPos.x} cy={r.mapPos.y} r={here ? 7 : 5.5} fill={here ? "#38bdf8" : r.id === target ? "#fbbf24" : "#e2e8f0"} />
              {open && (
                <text x={r.mapPos.x} y={r.mapPos.y + 14} textAnchor="middle" fontSize={7} fill="white">
                  {r.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
