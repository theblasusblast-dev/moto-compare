import { Dealer, DealerWithDistance, GeoPoint } from '../models/geo.model';

const EARTH_RADIUS_KM = 6371;

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;

/** Distancia en línea recta entre dos puntos (fórmula de Haversine). */
export function distanceKm(a: GeoPoint, b: GeoPoint): number {
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

/** Ordena las sedes de la más cercana a la más lejana. */
export function sortByDistance(origin: GeoPoint, dealers: Dealer[]): DealerWithDistance[] {
  return dealers
    .map((dealer) => ({ ...dealer, distanceKm: distanceKm(origin, dealer) }))
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

/**
 * URL del mapa embebido de OpenStreetMap.
 * El marcador queda en la ubicación del usuario y el encuadre incluye la sede más cercana.
 */
export function osmEmbedUrl(user: GeoPoint, target: GeoPoint): string {
  const padding = 0.02;
  const minLng = Math.min(user.lng, target.lng) - padding;
  const maxLng = Math.max(user.lng, target.lng) + padding;
  const minLat = Math.min(user.lat, target.lat) - padding;
  const maxLat = Math.max(user.lat, target.lat) + padding;
  return (
    'https://www.openstreetmap.org/export/embed.html' +
    `?bbox=${minLng},${minLat},${maxLng},${maxLat}&layer=mapnik&marker=${user.lat},${user.lng}`
  );
}

/** Enlace a OpenStreetMap con la ruta en moto desde el usuario hasta la sede. */
export function osmDirectionsUrl(user: GeoPoint, target: GeoPoint): string {
  return (
    'https://www.openstreetmap.org/directions?engine=fossgis_osrm_car' +
    `&route=${user.lat},${user.lng};${target.lat},${target.lng}`
  );
}
