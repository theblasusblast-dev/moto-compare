import { Injectable, computed, inject, signal } from '@angular/core';
import { CookieStorageService } from './cookie-storage.service';

export type ConsentValue = 'all' | 'necessary';

export const COOKIE_NAMES = {
  consent: 'mc_consent',
  session: 'mc_session',
  rememberEmail: 'mc_remember_email',
  lastCity: 'mc_last_city',
} as const;

/** Cookies opcionales: solo se guardan si el usuario acepta todas. */
const OPTIONAL_COOKIES: string[] = [COOKIE_NAMES.rememberEmail, COOKIE_NAMES.lastCity];

/** Maneja el banner de aceptación de cookies. */
@Injectable({ providedIn: 'root' })
export class CookieConsentService {
  private readonly cookies = inject(CookieStorageService);
  private readonly consent = signal<ConsentValue | null>(this.readConsent());

  /** true cuando el usuario todavía no ha decidido (se muestra el banner). */
  readonly pending = computed(() => this.consent() === null);
  readonly optionalAllowed = computed(() => this.consent() === 'all');

  acceptAll(): void {
    this.save('all');
  }

  acceptNecessary(): void {
    this.save('necessary');
    OPTIONAL_COOKIES.forEach((name) => this.cookies.delete(name));
  }

  /** Borra la decisión y las cookies opcionales para volver a mostrar el banner. */
  reset(): void {
    this.cookies.delete(COOKIE_NAMES.consent);
    OPTIONAL_COOKIES.forEach((name) => this.cookies.delete(name));
    this.consent.set(null);
  }

  private save(value: ConsentValue): void {
    this.cookies.set(COOKIE_NAMES.consent, value, 180);
    this.consent.set(value);
  }

  private readConsent(): ConsentValue | null {
    const value = this.cookies.get(COOKIE_NAMES.consent);
    return value === 'all' || value === 'necessary' ? value : null;
  }
}
