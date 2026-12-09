import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Moto } from '../../../core/models/moto.model';
import { FavoritesService } from '../../../core/services/favorites.service';
import { CopCurrencyPipe } from '../../pipes/cop-currency.pipe';
import { ImgFallbackDirective } from '../../directives/img-fallback.directive';

/** Tarjeta reutilizable del catálogo (igual al mockup). */
@Component({
  selector: 'app-moto-card',
  imports: [RouterLink, CopCurrencyPipe, ImgFallbackDirective],
  templateUrl: './moto-card.html',
  styleUrl: './moto-card.scss',
})
export class MotoCard {
  readonly moto = input.required<Moto>();
  protected readonly favorites = inject(FavoritesService);
}
