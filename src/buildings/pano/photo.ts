import type { PanoBuilding } from "./types";

/** Real 360 photos. Link yaws are approximate: tune per photo. */
export const photo: PanoBuilding = {
  id: "photo",
  name: "Photo 360 Apartment",
  floorPlan: { image: "/pano/photo-plan.png", width: 800, height: 500 },
  rooms: [
    {
      id: "lounge",
      name: "Lounge",
      plan: { x: 400, y: 350 },
      panorama: "/room1.jpg",
      // 658x240 image: vertical crop of a 658x329 sphere
      crop: { fullWidth: 658, fullHeight: 329, croppedWidth: 658, croppedHeight: 240, croppedX: 0, croppedY: 44 },
      links: [{ to: "living", yaw: -10, pitch: -5 }, { to: "office", yaw: 100, pitch: -10 }],
    },
    { id: "living", name: "Open living", plan: { x: 400, y: 130 }, panorama: "/room2.jpg", links: [{ to: "lounge", yaw: 180, pitch: -10 }, { to: "office", yaw: 120, pitch: -10 }] },
    { id: "office", name: "Office", plan: { x: 660, y: 385 }, panorama: "/room3.jpg", links: [{ to: "living", yaw: -60, pitch: -10 }, { to: "lounge", yaw: -90, pitch: -10 }] },
  ],
};
