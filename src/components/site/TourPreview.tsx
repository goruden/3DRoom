"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { getBuilding } from "@/buildings/registry";
import { getPanoBuilding } from "@/buildings/pano/registry";
import { TourErrorBoundary } from "../TourErrorBoundary";

const Scene = dynamic(() => import("../Scene").then((m) => m.Scene), { ssr: false });
const PanoTour = dynamic(() => import("../PanoTour").then((m) => m.PanoTour), { ssr: false });

export function TourPreview({
  kind,
  buildingId,
  className = "",
}: {
  kind: "3d" | "pano";
  buildingId: string;
  className?: string;
}) {
  const building = kind === "3d" ? getBuilding(buildingId) : getPanoBuilding(buildingId);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`glass glow relative overflow-hidden rounded-3xl ${className}`}>
      {building && active && visible ? (
        <TourErrorBoundary>
          {kind === "3d" ? (
            <Scene building={getBuilding(buildingId)!} className="relative h-full w-full bg-black" />
          ) : (
            <PanoTour building={getPanoBuilding(buildingId)!} className="relative h-full w-full bg-black" />
          )}
        </TourErrorBoundary>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-accent-a/30 via-transparent to-accent-b/30 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-muted">{kind === "3d" ? "Live 3D model" : "Live 360° tour"}</p>
          {building ? (
            <button
              onClick={() => setActive(true)}
              className="rounded-full bg-gradient-to-r from-accent-a to-accent-b px-6 py-3 font-medium text-black"
            >
              ▶ Enter the room
            </button>
          ) : (
            <p className="text-muted">3D tour coming soon</p>
          )}
        </div>
      )}
      {building && (
        <Link
          href={`/building/${buildingId}`}
          className="glass absolute bottom-3 right-3 rounded-full px-4 py-1.5 text-xs"
        >
          Full screen ↗
        </Link>
      )}
    </div>
  );
}
