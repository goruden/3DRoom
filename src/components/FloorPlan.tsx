"use client";
import { useState, type Ref } from "react";
import type { PanoBuilding } from "@/buildings/pano/types";

/**
 * Top-down floor plan overlay: shows every room, the current one with a view-direction cone,
 * and jumps to a room on click. Up on the plan = yaw 0, right = yaw 90.
 */
export function FloorPlan({
  building,
  current,
  coneRef,
  onGo,
}: {
  building: PanoBuilding;
  current: string;
  coneRef: Ref<HTMLDivElement>;
  onGo: (roomId: string) => void;
}) {
  const [open, setOpen] = useState(true);
  const fp = building.floorPlan;
  if (!fp) return null;

  return (
    <div className="absolute bottom-14 left-3 z-40 w-[min(320px,70vw)] select-none">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="glass mb-2 rounded-full px-3 py-1 text-xs text-white"
      >
        {open ? "Hide floor plan" : "Show floor plan"}
      </button>
      {open && (
        <div
          className="relative overflow-hidden rounded-xl border border-white/20 bg-black/70 shadow-lg"
          style={{ aspectRatio: `${fp.width} / ${fp.height}` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fp.image} alt={`${building.name} floor plan`} className="absolute inset-0 h-full w-full" draggable={false} />
          {building.rooms.map((r) => {
            if (!r.plan) return null;
            const here = r.id === current;
            return (
              <button
                key={r.id}
                onClick={() => onGo(r.id)}
                aria-label={`Go to ${r.name}`}
                aria-current={here}
                title={r.name}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(r.plan.x / fp.width) * 100}%`, top: `${(r.plan.y / fp.height) * 100}%` }}
              >
                {here && (
                  <div ref={coneRef} className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformOrigin: "0 0" }}>
                    <div
                      className="absolute -left-4 -top-9 h-9 w-8 bg-sky-300/70"
                      style={{ clipPath: "polygon(50% 100%, 0 0, 100% 0)" }}
                    />
                  </div>
                )}
                <span
                  className={`relative block rounded-full border-2 border-white ${
                    here ? "h-4 w-4 bg-sky-400" : "h-3 w-3 bg-white/60 hover:bg-amber-300"
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
