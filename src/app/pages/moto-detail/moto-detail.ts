import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CompareService, MAX_COMPARE } from '../../core/services/compare.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { MotoService } from '../../core/services/moto.service';
import { CopCurrencyPipe } from '../../shared/pipes/cop-currency.pipe';
import { ImgFallbackDirective } from '../../shared/directives/img-fallback.directive';

@Component({
  selector: 'app-moto-detail',
  imports: [RouterLink, CopCurrencyPipe, ImgFallbackDirective],
  templateUrl: './moto-detail.html',
  styleUrl: './moto-detail.scss',
})
export class MotoDetailPage {
  private readonly motoService = inject(MotoService);
  private readonly router = inject(Router);
  protected readonly favorites = inject(FavoritesService);
  protected readonly compare = inject(CompareService);

  /** Llega desde la ruta motocicletas/:id gracias a withComponentInputBinding(). */
  readonly id = input.required<string>();

  protected readonly moto = computed(() => this.motoService.getById(this.id()));
  protected readonly message = signal('');

  protected addToCompare(): void {
    const moto = this.moto();
    if (!moto) {
      return;
    }
    if (this.compare.has(moto.id) || this.compare.add(moto.id)) {
      this.router.navigateByUrl('/comparador');
    } else {
      this.message.set(`El comparador ya tiene ${MAX_COMPARE} motos. Quita una para agregar esta.`);
    }
  }
}
