export type PropertyType = "apartment" | "house" | "villa" | "loft";

export interface Listing {
  id: string;
  title: string;
  price: number;
  beds: number;
  baths: number;
  /** square metres */
  area: number;
  location: string;
  type: PropertyType;
  /** which tour to show: 3D model room or 360 photo tour */
  tour?: { kind: "3d" | "pano"; id: string; label: string };
  /** cover placeholder instead of a photo */
  gradient: [string, string];
}
