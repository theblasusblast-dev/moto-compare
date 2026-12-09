import { Pipe, PipeTransform } from '@angular/core';

const formatter = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });

/** Formatea un número como pesos colombianos: 31000000 -> "$ 31.000.000". */
@Pipe({ name: 'cop' })
export class CopCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return value === null || value === undefined ? '' : `$ ${formatter.format(value)}`;
  }
}
