"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { TourFallback } from "./TourErrorBoundary";
import { FloorPlan } from "./FloorPlan";
import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/markers-plugin/index.css";
import "@photo-sphere-viewer/virtual-tour-plugin/index.css";
import type { PanoBuilding } from "@/buildings/pano/types";

type TourApi = { setCurrentNode(id: string): Promise<boolean> | void };

export function PanoTour({
  building,
  className = "relative h-screen w-screen bg-black",
}: {
  building: PanoBuilding;
  className?: string;
}) {
  const viewerEl = useRef<HTMLDivElement>(null);
  const coneRef = useRef<HTMLDivElement>(null);
  const tourRef = useRef<TourApi | null>(null);
  const yawRef = useRef(0);
  const [failed, setFailed] = useState(false);
  const [current, setCurrent] = useState(building.rooms[0].id);

  // Callback ref: the cone element is re-created when the current room changes.
  const setCone = useCallback((el: HTMLDivElement | null) => {
    coneRef.current = el;
    if (el) el.style.transform = `rotate(${yawRef.current}deg)`;
  }, []);

  useEffect(() => {
    const el = viewerEl.current;
    if (!el) return;
    let cancelled = false;
    let destroy: (() => void) | undefined;

    (async () => {
      try {
        const [{ Viewer }, { MarkersPlugin }, { VirtualTourPlugin }] = await Promise.all([
          import("@photo-sphere-viewer/core"),
          import("@photo-sphere-viewer/markers-plugin"),
          import("@photo-sphere-viewer/virtual-tour-plugin"),
        ]);
        if (cancelled) return;

        const viewer = new Viewer({
          container: el,
          navbar: ["zoom", "move", "caption", "fullscreen"],
          defaultYaw: "0deg",
          plugins: [
            MarkersPlugin,
            [
              VirtualTourPlugin,
              {
                renderMode: "3d",
                preload: true,
                startNodeId: building.rooms[0].id,
                nodes: building.rooms.map((r) => ({
                  id: r.id,
                  name: r.name,
                  caption: r.name,
                  panorama: r.panorama,
                  panoData: r.crop,
                  links: r.links.map((l) => ({
                    nodeId: l.to,
                    position: { yaw: `${l.yaw}deg`, pitch: `${l.pitch ?? 0}deg` },
                  })),
                })),
              },
            ],
          ],
        });
        destroy = () => viewer.destroy();

        const tour = viewer.getPlugin(VirtualTourPlugin) as InstanceType<typeof VirtualTourPlugin>;
        tourRef.current = tour;
        tour.addEventListener("node-changed", (e) => setCurrent(e.node.id));
        viewer.addEventListener("position-updated", (e) => {
          yawRef.current = (e.position.yaw * 180) / Math.PI;
          if (coneRef.current) coneRef.current.style.transform = `rotate(${yawRef.current}deg)`;
        });
      } catch (err) {
        console.error("panorama viewer failed", err);
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      tourRef.current = null;
      destroy?.();
    };
  }, [building]);

  if (failed) return <div className={className}><TourFallback /></div>;
  return (
    <div className={className}>
      <div ref={viewerEl} className="absolute inset-0" aria-label={`${building.name} 360° tour`} />
      <FloorPlan building={building} current={current} coneRef={setCone} onGo={(id) => tourRef.current?.setCurrentNode(id)} />
    </div>
  );
}
