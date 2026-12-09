import { Injectable, computed, inject, signal } from '@angular/core';
import { LocalStoreService } from './local-store.service';

const FAVORITES_KEY = 'mc_favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly store = inject(LocalStoreService);
  private readonly ids = signal<string[]>(this.store.read<string[]>(FAVORITES_KEY, []));

  readonly favoriteIds = this.ids.asReadonly();
  readonly count = computed(() => this.ids().length);

  isFavorite(id: string): boolean {
    return this.ids().includes(id);
  }

  toggle(id: string): void {
    const next = this.isFavorite(id) ? this.ids().filter((fav) => fav !== id) : [...this.ids(), id];
    this.ids.set(next);
    this.store.write(FAVORITES_KEY, next);
  }
}
