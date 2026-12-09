import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GeoPoint } from '../models/geo.model';

/**
 * Envuelve la API de geolocalización del navegador en un Observable
 * y traduce los errores a mensajes claros en español.
 */
@Injectable({ providedIn: 'root' })
export class GeolocationService {
  getCurrentPosition(): Observable<GeoPoint> {
    return new Observable<GeoPoint>((subscriber) => {
      if (!('geolocation' in navigator)) {
        subscriber.error(new Error('Tu navegador no soporta geolocalización.'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          subscriber.next({ lat: position.coords.latitude, lng: position.coords.longitude });
          subscriber.complete();
        },
        (error) => subscriber.error(new Error(this.toMessage(error))),
        { enableHighAccuracy: false, timeout: 10_000, maximumAge: 60_000 },
      );
    });
  }

  private toMessage(error: GeolocationPositionError): string {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        return 'Negaste el permiso de ubicación. Puedes elegir tu ciudad manualmente.';
      case error.POSITION_UNAVAILABLE:
        return 'No pudimos determinar tu ubicación. Intenta de nuevo o elige tu ciudad.';
      case error.TIMEOUT:
        return 'La ubicación tardó demasiado en responder. Intenta de nuevo.';
      default:
        return 'Ocurrió un error inesperado al obtener tu ubicación.';
    }
  }
}
