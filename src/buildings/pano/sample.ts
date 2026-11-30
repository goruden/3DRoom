import type { PanoBuilding } from "./types";

/** Generated placeholder panoramas (degree grid + labels). */
export const sample: PanoBuilding = {
  id: "sample",
  name: "Sample 360 Apartment",
  rooms: [
    { id: "living", name: "Living room", panorama: "/pano/living.jpg", links: [{ to: "kitchen", yaw: -90, pitch: -10 }, { to: "bedroom", yaw: 90, pitch: -10 }] },
    { id: "kitchen", name: "Kitchen", panorama: "/pano/kitchen.jpg", links: [{ to: "living", yaw: 90, pitch: -10 }] },
    { id: "bedroom", name: "Bedroom", panorama: "/pano/bedroom.jpg", links: [{ to: "living", yaw: -90, pitch: -10 }] },
  ],
};
