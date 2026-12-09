export interface GeoPoint {
  lat: number;
  lng: number;
}

/** Sede de ejemplo (datos ficticios para el proyecto). */
export interface Dealer extends GeoPoint {
  id: string;
  name: string;
  city: string;
  address: string;
  brands: string[];
}

export interface DealerWithDistance extends Dealer {
  distanceKm: number;
}
