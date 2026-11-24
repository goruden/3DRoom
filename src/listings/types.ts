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
  /** id of a Building in the registry; enables the 3D tour */
  tourId?: string;
  /** cover placeholder instead of a photo */
  gradient: [string, string];
}
