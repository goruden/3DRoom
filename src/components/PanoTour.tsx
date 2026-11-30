"use client";
import { useEffect, useRef, useState } from "react";
import { TourFallback } from "./TourErrorBoundary";
import { Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { VirtualTourPlugin } from "@photo-sphere-viewer/virtual-tour-plugin";
import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/markers-plugin/index.css";
import "@photo-sphere-viewer/virtual-tour-plugin/index.css";
import type { PanoBuilding } from "@/buildings/pano/types";

export function PanoTour({
  building,
  className = "relative h-screen w-screen bg-black",
}: {
  building: PanoBuilding;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let viewer: Viewer;
    try {
      viewer = new Viewer({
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
    } catch (err) {
      console.error("panorama viewer failed", err);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFailed(true);
      return;
    }
    return () => viewer.destroy();
  }, [building]);

  if (failed) return <div className={className}><TourFallback /></div>;
  return <div ref={ref} className={className} aria-label={`${building.name} 360° tour`} />;
}
