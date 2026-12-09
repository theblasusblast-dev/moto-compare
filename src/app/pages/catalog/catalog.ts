import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Moto } from '../../core/models/moto.model';
import { MotoService } from '../../core/services/moto.service';
import { MotoCard } from '../../shared/components/moto-card/moto-card';

type SortOption = 'relevancia' | 'precio-asc' | 'precio-desc' | 'potencia';

const ALL = 'Todas';

@Component({
  selector: 'app-catalog',
  imports: [FormsModule, MotoCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class CatalogPage {
  private readonly motoService = inject(MotoService);
  private readonly motos = toSignal(this.motoService.getAll(), { initialValue: [] as Moto[] });

  /** Query param opcional ?marca=KTM (lo usa la página de Marcas). */
  readonly marca = input<string>();

  protected readonly brands = [ALL, ...this.motoService.getBrands().map((brand) => brand.name)];
  protected readonly categories = [ALL, ...this.motoService.getCategories()];

  protected readonly selectedBrand = linkedSignal(() => this.marca() ?? ALL);
  protected readonly selectedCategory = signal(ALL);
  protected readonly search = signal('');
  protected readonly sort = signal<SortOption>('relevancia');

  /** Lista filtrada y ordenada; se recalcula sola cuando cambia un filtro. */
  protected readonly filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const result = this.motos().filter(
      (moto) =>
        (this.selectedBrand() === ALL || moto.brand === this.selectedBrand()) &&
        (this.selectedCategory() === ALL || moto.category === this.selectedCategory()) &&
        `${moto.brand} ${moto.model}`.toLowerCase().includes(term),
    );
    return this.sortMotos(result, this.sort());
  });

  protected clearFilters(): void {
    this.selectedBrand.set(ALL);
    this.selectedCategory.set(ALL);
    this.search.set('');
    this.sort.set('relevancia');
  }

  private sortMotos(list: Moto[], option: SortOption): Moto[] {
    const copy = [...list];
    switch (option) {
      case 'precio-asc':
        return copy.sort((a, b) => a.price - b.price);
      case 'precio-desc':
        return copy.sort((a, b) => b.price - a.price);
      case 'potencia':
        return copy.sort((a, b) => b.powerHp - a.powerHp);
      default:
        return copy;
    }
  }
}
