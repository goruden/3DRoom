export interface PanoLink {
  /** target room id */
  to: string;
  /** degrees; 0 = centre of the image, positive = right */
  yaw: number;
  /** degrees, negative = below horizon */
  pitch?: number;
}

/** Partial panorama: image covers less than the full 360x180 sphere */
export interface PanoCrop {
  fullWidth: number;
  fullHeight: number;
  croppedWidth: number;
  croppedHeight: number;
  croppedX: number;
  croppedY: number;
}

export interface PanoRoom {
  id: string;
  name: string;
  /** equirectangular image path, e.g. /pano/living.jpg */
  panorama: string;
  /** only for images that are not a full 2:1 sphere */
  crop?: PanoCrop;
  /** position on the floor plan image, in image pixels */
  plan?: { x: number; y: number };
  links: PanoLink[];
}

/** Top-down floor plan image. Up = yaw 0, right = yaw 90. */
export interface FloorPlan {
  image: string;
  width: number;
  height: number;
}

export interface PanoBuilding {
  id: string;
  name: string;
  floorPlan?: FloorPlan;
  rooms: PanoRoom[];
}
