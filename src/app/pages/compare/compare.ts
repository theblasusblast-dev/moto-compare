import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDragPlaceholder,
  CdkDropList,
  CdkDropListGroup,
  moveItemInArray,
} from '@angular/cdk/drag-drop';
import { Moto } from '../../core/models/moto.model';
import { CompareService, MAX_COMPARE } from '../../core/services/compare.service';
import { MotoService } from '../../core/services/moto.service';
import { CopCurrencyPipe } from '../../shared/pipes/cop-currency.pipe';
import { ImgFallbackDirective } from '../../shared/directives/img-fallback.directive';

interface CompareRow {
  label: string;
  better: 'high' | 'low';
  format: 'cop' | 'number';
  unit: string;
  value: (moto: Moto) => number;
}

interface TableCell {
  text: string;
  winner: boolean;
}

/** Criterios de la tabla comparativa. "better" indica si gana el mayor o el menor. */
const ROWS: CompareRow[] = [
  { label: 'Precio', better: 'low', format: 'cop', unit: '', value: (m) => m.price },
  { label: 'Cilindrada', better: 'high', format: 'number', unit: 'cc', value: (m) => m.displacementCc },
  { label: 'Potencia', better: 'high', format: 'number', unit: 'hp', value: (m) => m.powerHp },
  { label: 'Torque', better: 'high', format: 'number', unit: 'Nm', value: (m) => m.torqueNm },
  { label: 'Peso', better: 'low', format: 'number', unit: 'kg', value: (m) => m.weightKg },
  {
    label: 'Potencia por cada 100 kg',
    better: 'high',
    format: 'number',
    unit: 'hp',
    value: (m) => Math.round((m.powerHp / m.weightKg) * 1000) / 10,
  },
  { label: 'Consumo aprox.', better: 'high', format: 'number', unit: 'km/L', value: (m) => m.consumptionKmL },
  {
    label: 'Autonomía aprox.',
    better: 'high',
    format: 'number',
    unit: 'km',
    value: (m) => Math.round(m.tankL * m.consumptionKmL),
  },
  { label: 'Mantenimiento/año', better: 'low', format: 'cop', unit: '', value: (m) => m.maintenanceCostYear },
  {
    label: 'Precio por cada hp',
    better: 'low',
    format: 'cop',
    unit: '',
    value: (m) => Math.round(m.price / m.powerHp),
  },
];

@Component({
  selector: 'app-compare',
  imports: [RouterLink, CdkDropListGroup, CdkDropList, CdkDrag, CdkDragPlaceholder, CopCurrencyPipe, ImgFallbackDirective],
  templateUrl: './compare.html',
  styleUrl: './compare.scss',
})
export class ComparePage {
  private readonly motoService = inject(MotoService);
  private readonly copPipe = new CopCurrencyPipe();
  protected readonly compare = inject(CompareService);
  protected readonly max = MAX_COMPARE;

  private readonly motos = toSignal(this.motoService.getAll(), { initialValue: [] as Moto[] });
  protected readonly search = signal('');
  protected readonly message = signal('');

  protected readonly selected = computed(() => this.motoService.getByIds(this.compare.selectedIds()));

  /** Motos disponibles para arrastrar: las que no están seleccionadas. */
  protected readonly pool = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.motos().filter(
      (moto) =>
        !this.compare.has(moto.id) && `${moto.brand} ${moto.model}`.toLowerCase().includes(term),
    );
  });

  protected readonly emptySlots = computed(() =>
    Array.from({ length: MAX_COMPARE - this.selected().length }),
  );

  protected readonly table = computed(() => {
    const motos = this.selected();
    return ROWS.map((row) => {
      const values = motos.map(row.value);
      const best = row.better === 'high' ? Math.max(...values) : Math.min(...values);
      const cells: TableCell[] = values.map((value) => ({
        text: this.format(row, value),
        winner: value === best,
      }));
      return { label: row.label, cells };
    });
  });

  /** Cuántos criterios gana cada moto seleccionada. */
  protected readonly wins = computed(() =>
    this.selected().map((_, index) => this.table().filter((row) => row.cells[index].winner).length),
  );

  protected readonly verdict = computed(() => {
    const motos = this.selected();
    const wins = this.wins();
    if (motos.length < 2) {
      return '';
    }
    const top = Math.max(...wins);
    const leaders = motos.filter((_, index) => wins[index] === top);
    if (leaders.length > 1) {
      return `Empate técnico: ${leaders.map((m) => m.model).join(' y ')} ganan ${top} de ${ROWS.length} criterios cada una.`;
    }
    return `La ${leaders[0].brand} ${leaders[0].model} gana en ${top} de ${ROWS.length} criterios.`;
  });

  /** Permite soltar en la comparación solo si queda espacio. */
  protected readonly canEnter = (): boolean => !this.compare.isFull();

  protected onDropToSelected(event: CdkDragDrop<Moto[], Moto[], Moto>): void {
    if (event.previousContainer === event.container) {
      const ids = [...this.compare.selectedIds()];
      moveItemInArray(ids, event.previousIndex, event.currentIndex);
      this.compare.setOrder(ids);
      return;
    }
    this.add(event.item.data, event.currentIndex);
  }

  protected onDropToPool(event: CdkDragDrop<Moto[], Moto[], Moto>): void {
    if (event.previousContainer !== event.container) {
      this.compare.remove(event.item.data.id);
    }
  }

  protected onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  /** Alternativa táctil/teclado al drag and drop. */
  protected add(moto: Moto, index?: number): void {
    const added = this.compare.add(moto.id, index);
    this.message.set(added ? '' : `Solo puedes comparar ${MAX_COMPARE} motos a la vez.`);
  }

  protected remove(moto: Moto): void {
    this.compare.remove(moto.id);
    this.message.set('');
  }

  private format(row: CompareRow, value: number): string {
    return row.format === 'cop'
      ? this.copPipe.transform(value)
      : `${value.toLocaleString('es-CO')} ${row.unit}`;
  }
}
