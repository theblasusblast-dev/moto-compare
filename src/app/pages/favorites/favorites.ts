import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../core/services/favorites.service';
import { MotoService } from '../../core/services/moto.service';
import { MotoCard } from '../../shared/components/moto-card/moto-card';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink, MotoCard],
  template: `
    <section class="container page">
      <h1 class="page-title">Favoritos</h1>
      @if (motos().length) {
        <p class="muted">Tienes {{ motos().length }} moto(s) guardada(s). Toca la ★ para quitarla.</p>
        <div class="grid">
          @for (moto of motos(); track moto.id) {
            <app-moto-card [moto]="moto" />
          }
        </div>
      } @else {
        <div class="empty">
          <p class="empty__icon" aria-hidden="true">☆</p>
          <h2>Aún no tienes favoritas</h2>
          <p class="muted">Marca con la estrella las motos que te gusten y aparecerán aquí.</p>
          <a routerLink="/motocicletas" class="btn btn-primary">Explorar catálogo</a>
        </div>
      }
    </section>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: var(--space-5);
    }
    .empty {
      text-align: center;
      padding: var(--space-7) 0;
    }
    .empty__icon {
      font-size: 3rem;
      margin: 0;
      color: var(--color-gold);
    }
  `,
})
export class FavoritesPage {
  private readonly motoService = inject(MotoService);
  private readonly favorites = inject(FavoritesService);

  protected readonly motos = computed(() => this.motoService.getByIds(this.favorites.favoriteIds()));
}
