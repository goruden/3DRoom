import type { PanoBuilding } from "./types";

/** Generated placeholder panoramas (degree grid + labels). */
export const sample: PanoBuilding = {
  id: "sample",
  name: "Sample 360 Apartment",
  floorPlan: { image: "/pano/sample-plan.png", width: 800, height: 500 },
  rooms: [
    { id: "living", name: "Living room", plan: { x: 400, y: 250 }, panorama: "/pano/living.jpg", links: [{ to: "kitchen", yaw: -90, pitch: -10 }, { to: "bedroom", yaw: 90, pitch: -10 }] },
    { id: "kitchen", name: "Kitchen", plan: { x: 650, y: 250 }, panorama: "/pano/kitchen.jpg", links: [{ to: "living", yaw: 90, pitch: -10 }] },
    { id: "bedroom", name: "Bedroom", plan: { x: 150, y: 250 }, panorama: "/pano/bedroom.jpg", links: [{ to: "living", yaw: -90, pitch: -10 }] },
  ],
};
