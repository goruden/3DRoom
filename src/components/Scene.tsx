"use client";
import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import type { Building } from "@/buildings/types";
import { useNav } from "@/lib/store";
import { Room } from "./Room";
import { CameraRig } from "./CameraRig";
import { Minimap } from "./Minimap";

export function Scene({
  building,
  className = "relative h-screen w-screen bg-black",
}: {
  building: Building;
  className?: string;
}) {
  const ready = useNav((s) => s.building?.id === building.id);
  useEffect(() => {
    useNav.getState().init(building);
    return () => useNav.getState().reset();
  }, [building]);

  return (
    <div className={className}>
      {ready && (
        <Canvas camera={{ fov: 75, near: 0.05, far: 100, position: building.rooms[0].spawn }}>
          <color attach="background" args={["#bcd8ee"]} />
          <ambientLight intensity={0.6} />
          {building.rooms.map((r) => (
            <Room key={r.id} room={r} building={building} />
          ))}
          <CameraRig />
        </Canvas>
      )}
      <Minimap building={building} />
    </div>
  );
}
