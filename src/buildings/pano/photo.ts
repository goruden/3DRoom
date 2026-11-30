import type { PanoBuilding } from "./types";

/** Real 360 photos. Link yaws are approximate: tune per photo. */
export const photo: PanoBuilding = {
  id: "photo",
  name: "Photo 360 Apartment",
  rooms: [
    {
      id: "lounge",
      name: "Lounge",
      panorama: "/room1.jpg",
      // 658x240 image: vertical crop of a 658x329 sphere
      crop: { fullWidth: 658, fullHeight: 329, croppedWidth: 658, croppedHeight: 240, croppedX: 0, croppedY: 44 },
      links: [{ to: "living", yaw: -10, pitch: -5 }, { to: "office", yaw: 150, pitch: -10 }],
    },
    { id: "living", name: "Open living", panorama: "/room2.jpg", links: [{ to: "lounge", yaw: -85, pitch: -10 }, { to: "office", yaw: 120, pitch: -10 }] },
    { id: "office", name: "Office", panorama: "/room3.jpg", links: [{ to: "living", yaw: -60, pitch: -10 }, { to: "lounge", yaw: 90, pitch: -10 }] },
  ],
};
