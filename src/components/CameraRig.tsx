"use client";
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useNav } from "@/lib/store";
import { findRoomPath } from "@/lib/path";
import { pathToWaypoints } from "@/lib/waypoints";

const SPEED = 3.2; // units per second
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

interface Move {
  pts: THREE.Vector3[];
  cum: number[];
  total: number;
  t: number;
  room: string;
}

export function CameraRig() {
  const { camera, gl } = useThree();
  const move = useRef<Move | null>(null);
  const look = useRef({ yaw: 0, pitch: 0 });
  const target = useNav((s) => s.target);

  // drag to look around
  useEffect(() => {
    const el = gl.domElement;
    let drag: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => (drag = { x: e.clientX, y: e.clientY });
    const up = () => (drag = null);
    const mv = (e: PointerEvent) => {
      if (!drag) return;
      look.current.yaw += (e.clientX - drag.x) * 0.004;
      look.current.pitch = Math.max(-1.2, Math.min(1.2, look.current.pitch + (e.clientY - drag.y) * 0.004));
      drag = { x: e.clientX, y: e.clientY };
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointermove", mv);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointermove", mv);
    };
  }, [gl]);

  // initial placement
  useEffect(() => {
    const { building, currentRoom } = useNav.getState();
    const r = building?.rooms.find((r) => r.id === currentRoom);
    if (r) camera.position.set(...r.spawn);
  }, [camera]);

  // (re)start a move whenever the target changes
  useEffect(() => {
    if (!target) return;
    const { building } = useNav.getState();
    if (!building) return;
    // start from the room nearest the camera (handles retarget mid-move)
    const near = building.rooms.reduce((best, r) =>
      Math.abs(r.position[0] - camera.position.x) + Math.abs(r.position[2] - camera.position.z) <
      Math.abs(best.position[0] - camera.position.x) + Math.abs(best.position[2] - camera.position.z)
        ? r
        : best,
    );
    const path = findRoomPath(building, near.id, target);
    if (!path) return;
    const pts = [camera.position.clone(), ...pathToWaypoints(building, path).map((p) => new THREE.Vector3(...p))];
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
    move.current = { pts, cum, total: Math.max(cum[cum.length - 1], 0.001), t: 0, room: target };
  }, [target, camera]);

  useFrame((_, dt) => {
    camera.rotation.set(look.current.pitch, look.current.yaw, 0, "YXZ");
    const m = move.current;
    if (!m) return;
    m.t = Math.min(1, m.t + (dt * SPEED) / m.total);
    const dist = ease(m.t) * m.total;
    let i = 1;
    while (i < m.cum.length - 1 && m.cum[i] < dist) i++;
    const seg = m.cum[i] - m.cum[i - 1] || 1;
    camera.position.lerpVectors(m.pts[i - 1], m.pts[i], Math.min(1, (dist - m.cum[i - 1]) / seg));
    if (m.t >= 1) {
      move.current = null;
      useNav.getState().arrived(m.room);
    }
  });

  return null;
}
