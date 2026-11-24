import type { Building } from "../types";

// Rooms are 6x3x6 boxes. kitchen is +x of living, bedroom is -x of living.
// Doorways sit on the shared walls at z=0.
export const demo: Building = {
  id: "demo",
  name: "Demo Apartment",
  rooms: [
    { id: "living", name: "Living room", position: [0, 0, 0], size: [6, 3, 6], mapPos: { x: 50, y: 50 }, spawn: [0, 1.6, 0] },
    { id: "kitchen", name: "Kitchen", position: [6, 0, 0], size: [6, 3, 6], mapPos: { x: 85, y: 50 }, spawn: [6, 1.6, 0] },
    { id: "bedroom", name: "Bedroom", position: [-6, 0, 0], size: [6, 3, 6], mapPos: { x: 15, y: 50 }, spawn: [-6, 1.6, 0] },
  ],
  connections: [
    { a: { room: "living", doorPos: [2.3, 1.6, 0] }, b: { room: "kitchen", doorPos: [3.7, 1.6, 0] } },
    { a: { room: "living", doorPos: [-2.3, 1.6, 0] }, b: { room: "bedroom", doorPos: [-3.7, 1.6, 0] } },
  ],
};
