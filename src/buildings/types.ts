export type Vec3 = [number, number, number];

export interface Room {
  id: string;
  name: string;
  /** optional GLB path, unused for now */
  model?: string;
  /** world-space centre of the room floor */
  position: Vec3;
  /** width (x), height (y), depth (z) */
  size: Vec3;
  /** minimap coords, 0..100 */
  mapPos: { x: number; y: number };
  /** camera position when standing in the room */
  spawn: Vec3;
}

export interface DoorSide {
  room: string;
  /** world-space point just inside this room, at the doorway */
  doorPos: Vec3;
}

export interface Connection {
  a: DoorSide;
  b: DoorSide;
}

export interface Building {
  id: string;
  name: string;
  thumbnail?: string;
  rooms: Room[];
  connections: Connection[];
}
