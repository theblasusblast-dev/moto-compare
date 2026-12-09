import { Injectable, computed, inject, signal } from '@angular/core';
import { LocalStoreService } from './local-store.service';

const COMPARE_KEY = 'mc_compare';
export const MAX_COMPARE = 3;

/** Lista de motos seleccionadas para comparar (máximo 3). */
@Injectable({ providedIn: 'root' })
export class CompareService {
  private readonly store = inject(LocalStoreService);
  private readonly ids = signal<string[]>(this.store.read<string[]>(COMPARE_KEY, []));

  readonly selectedIds = this.ids.asReadonly();
  readonly isFull = computed(() => this.ids().length >= MAX_COMPARE);

  has(id: string): boolean {
    return this.ids().includes(id);
  }

  /** Agrega en una posición; devuelve false si ya está llena o ya existe. */
  add(id: string, index = this.ids().length): boolean {
    if (this.has(id) || this.isFull()) {
      return false;
    }
    const next = [...this.ids()];
    next.splice(index, 0, id);
    this.save(next);
    return true;
  }

  remove(id: string): void {
    this.save(this.ids().filter((current) => current !== id));
  }

  /** Reemplaza el orden completo (se usa al reordenar con drag and drop). */
  setOrder(ids: string[]): void {
    this.save(ids.slice(0, MAX_COMPARE));
  }

  clear(): void {
    this.save([]);
  }

  private save(ids: string[]): void {
    this.ids.set(ids);
    this.store.write(COMPARE_KEY, ids);
  }
}
