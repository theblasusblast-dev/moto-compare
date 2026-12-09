import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { MotoService } from '../../core/services/moto.service';
import { MotoCard } from '../../shared/components/moto-card/moto-card';

interface Feature {
  icon: string;
  title: string;
  text: string;
  link: string;
  cta: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, MotoCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  private readonly motos = toSignal(inject(MotoService).getAll(), { initialValue: [] });

  /** Las 4 primeras motos del catálogo, igual que en el mockup. */
  protected readonly featured = computed(() => this.motos().slice(0, 4));
  protected readonly total = computed(() => this.motos().length);

  protected readonly features: Feature[] = [
    {
      icon: '⚖️',
      title: 'Compara lado a lado',
      text: 'Arrastra hasta 3 motos y descubre cuál gana en potencia, consumo y costo.',
      link: '/comparador',
      cta: 'Ir al comparador',
    },
    {
      icon: '📍',
      title: 'Sede más cercana',
      text: 'Usamos tu ubicación para mostrarte el punto de venta más cerca de ti.',
      link: '/marcas',
      cta: 'Buscar sede',
    },
    {
      icon: '🔧',
      title: 'Tu garaje',
      text: 'Registra tus motos y organiza el mantenimiento en un tablero.',
      link: '/mi-garaje',
      cta: 'Abrir Mi Garaje',
    },
  ];
}
