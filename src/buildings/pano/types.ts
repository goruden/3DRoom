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
  links: PanoLink[];
}

export interface PanoBuilding {
  id: string;
  name: string;
  rooms: PanoRoom[];
}
