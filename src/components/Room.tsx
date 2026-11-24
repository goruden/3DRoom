"use client";
import type { Building, Room as RoomT } from "@/buildings/types";
import { useNav } from "@/lib/store";

const T = 0.12; // wall thickness
const DOOR_W = 1.4;
const DOOR_H = 2.4;
const WALL = "#e8e2d6";

function Box({ p, s, color = WALL }: { p: [number, number, number]; s: [number, number, number]; color?: string }) {
  return (
    <mesh position={p}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

/** Wall on the +x or -x side (normal along x), optionally with a doorway at z=0. */
function SideWall({ x, h, d, door }: { x: number; h: number; d: number; door: boolean }) {
  if (!door) return <Box p={[x, h / 2, 0]} s={[T, h, d]} />;
  const sideLen = (d - DOOR_W) / 2;
  const zc = DOOR_W / 2 + sideLen / 2;
  return (
    <>
      <Box p={[x, h / 2, zc]} s={[T, h, sideLen]} />
      <Box p={[x, h / 2, -zc]} s={[T, h, sideLen]} />
      <Box p={[x, DOOR_H + (h - DOOR_H) / 2, 0]} s={[T, h - DOOR_H, DOOR_W]} />
    </>
  );
}

export function Room({ room, building }: { room: RoomT; building: Building }) {
  const goTo = useNav((s) => s.goTo);
  const [w, h, d] = room.size;
  const doors = building.connections.flatMap((c) =>
    c.a.room === room.id ? [{ side: c.a, other: c.b.room }] : c.b.room === room.id ? [{ side: c.b, other: c.a.room }] : [],
  );
  const hasDoor = (sign: 1 | -1) =>
    doors.some((dr) => Math.sign(dr.side.doorPos[0] - room.position[0]) === sign);

  return (
    <group position={room.position}>
      <Box p={[0, -T / 2, 0]} s={[w, T, d]} color="#9b7b5a" />
      <Box p={[0, h + T / 2, 0]} s={[w, T, d]} color="#f4f1ea" />
      <Box p={[0, h / 2, -d / 2]} s={[w, h, T]} />
      <Box p={[0, h / 2, d / 2]} s={[w, h, T]} />
      <SideWall x={w / 2} h={h} d={d} door={hasDoor(1)} />
      <SideWall x={-w / 2} h={h} d={d} door={hasDoor(-1)} />
      <pointLight position={[0, h - 0.3, 0]} intensity={12} distance={10} />
      {/* door hotspots: click to walk into the neighbouring room */}
      {doors.map((dr) => {
        const lx = dr.side.doorPos[0] - room.position[0];
        const sign = Math.sign(lx);
        return (
          <mesh
            key={dr.other}
            position={[sign * (w / 2 - 0.2), DOOR_H / 2, 0]}
            rotation={[0, Math.PI / 2, 0]}
            onClick={(e) => {
              e.stopPropagation();
              goTo(dr.other);
            }}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "")}
          >
            <planeGeometry args={[DOOR_W, DOOR_H]} />
            <meshBasicMaterial color="#6cf" transparent opacity={0.18} side={2} />
          </mesh>
        );
      })}
      {/* simple furniture so rooms look different */}
      {room.id === "living" && <Box p={[0, 0.4, -2]} s={[2, 0.8, 0.9]} color="#5b6b8c" />}
      {room.id === "kitchen" && <Box p={[0, 0.45, -2.5]} s={[4, 0.9, 0.7]} color="#8c8c8c" />}
      {room.id === "bedroom" && <Box p={[0, 0.3, -1.5]} s={[2, 0.6, 2.2]} color="#a0525c" />}
    </group>
  );
}
