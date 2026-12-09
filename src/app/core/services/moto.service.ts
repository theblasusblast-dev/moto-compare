import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { BRANDS, MOTOS } from '../data/motos.data';
import { Brand, Moto, MotoCategory } from '../models/moto.model';

/**
 * Acceso al catálogo. Devuelve Observables para simular una API:
 * si mañana existe un backend, solo cambia este servicio (HttpClient).
 */
@Injectable({ providedIn: 'root' })
export class MotoService {
  getAll(): Observable<Moto[]> {
    return of(MOTOS);
  }

  getById(id: string): Moto | undefined {
    return MOTOS.find((moto) => moto.id === id);
  }

  getByIds(ids: string[]): Moto[] {
    return ids
      .map((id) => this.getById(id))
      .filter((moto): moto is Moto => moto !== undefined);
  }

  getBrands(): Brand[] {
    return BRANDS;
  }

  getCategories(): MotoCategory[] {
    return [...new Set(MOTOS.map((moto) => moto.category))];
  }

  countByBrand(brand: string): number {
    return MOTOS.filter((moto) => moto.brand === brand).length;
  }
}
