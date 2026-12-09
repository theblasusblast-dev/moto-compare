import { Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Si una imagen no carga, la reemplaza por una silueta genérica.
 * Uso: <img [src]="..." appImgFallback>
 */
@Directive({
  selector: 'img[appImgFallback]',
  host: { '(error)': 'useFallback()' },
})
export class ImgFallbackDirective {
  readonly appImgFallback = input<string>('');
  private readonly element = inject<ElementRef<HTMLImageElement>>(ElementRef);
  private applied = false;

  useFallback(): void {
    if (this.applied) {
      return;
    }
    this.applied = true;
    this.element.nativeElement.src = this.appImgFallback() || 'motos/placeholder.svg';
  }
}
