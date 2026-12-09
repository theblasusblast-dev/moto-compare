import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CITIES, CITY_CENTERS, DEALERS } from '../../core/data/dealers.data';
import { GeoPoint } from '../../core/models/geo.model';
import { CookieStorageService } from '../../core/services/cookie-storage.service';
import { COOKIE_NAMES, CookieConsentService } from '../../core/services/cookie-consent.service';
import { GeolocationService } from '../../core/services/geolocation.service';
import { MotoService } from '../../core/services/moto.service';
import { osmDirectionsUrl, osmEmbedUrl, sortByDistance } from '../../core/utils/geo.utils';

type GeoStatus = 'idle' | 'loading' | 'ready' | 'error';

const ANY_BRAND = 'Cualquier marca';

@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.html',
  styleUrl: './brands.scss',
})
export class BrandsPage {
  private readonly geolocation = inject(GeolocationService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly cookies = inject(CookieStorageService);
  private readonly consent = inject(CookieConsentService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly motoService = inject(MotoService);

  protected readonly brands = this.motoService.getBrands().map((brand) => ({
    ...brand,
    models: this.motoService.countByBrand(brand.name),
  }));
  protected readonly brandOptions = [ANY_BRAND, ...this.brands.map((brand) => brand.name)];
  protected readonly cities = CITIES;

  protected readonly status = signal<GeoStatus>('idle');
  protected readonly errorMessage = signal('');
  protected readonly origin = signal<GeoPoint | null>(null);
  protected readonly originLabel = signal('');
  protected readonly brandFilter = signal(ANY_BRAND);
  /** Ciudad guardada en cookie la última vez (si se aceptaron cookies). */
  protected readonly lastCity = signal(this.cookies.get(COOKIE_NAMES.lastCity) ?? '');

  protected readonly ranking = computed(() => {
    const origin = this.origin();
    if (!origin) {
      return [];
    }
    const brand = this.brandFilter();
    const dealers = brand === ANY_BRAND ? DEALERS : DEALERS.filter((d) => d.brands.includes(brand));
    return sortByDistance(origin, dealers).slice(0, 3);
  });

  protected readonly nearest = computed(() => this.ranking()[0] ?? null);

  protected readonly mapUrl = computed<SafeResourceUrl | null>(() => {
    const origin = this.origin();
    const nearest = this.nearest();
    return origin && nearest
      ? this.sanitizer.bypassSecurityTrustResourceUrl(osmEmbedUrl(origin, nearest))
      : null;
  });

  /** Enlace "Cómo llegar" desde el origen hasta la sede más cercana. */
  protected readonly directionsUrl = computed(() => {
    const origin = this.origin();
    const nearest = this.nearest();
    return origin && nearest ? osmDirectionsUrl(origin, nearest) : '';
  });

  constructor() {
    // Al entrar a la página se intenta usar la ubicación actual de una vez.
    this.locate();
  }

  /** Pide la ubicación al navegador a través del servicio. */
  protected locate(): void {
    this.status.set('loading');
    this.errorMessage.set('');
    this.geolocation
      .getCurrentPosition()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (point) => {
          this.origin.set(point);
          this.originLabel.set('tu ubicación actual');
          this.status.set('ready');
        },
        error: (error: Error) => {
          this.errorMessage.set(error.message);
          this.status.set('error');
        },
      });
  }

  /** Alternativa cuando se niega el permiso: elegir ciudad a mano. */
  protected useCity(city: string): void {
    const center = CITY_CENTERS[city];
    if (!center) {
      return;
    }
    this.origin.set(center);
    this.originLabel.set(city);
    this.status.set('ready');
    if (this.consent.optionalAllowed()) {
      this.cookies.set(COOKIE_NAMES.lastCity, city, 30);
      this.lastCity.set(city);
    }
  }

  protected onCityChange(event: Event): void {
    this.useCity((event.target as HTMLSelectElement).value);
  }

  protected onBrandChange(event: Event): void {
    this.brandFilter.set((event.target as HTMLSelectElement).value);
  }
}
