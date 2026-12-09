import { Component, inject, signal } from '@angular/core';
import { CookieEntry, CookieStorageService } from '../../core/services/cookie-storage.service';
import { CookieConsentService } from '../../core/services/cookie-consent.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styles: `
    .about {
      max-width: 820px;
    }
    .team {
      padding-left: var(--space-5);
    }
    .cookies {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: var(--space-4);
      font-size: 0.92rem;
    }
    .cookies th,
    .cookies td {
      text-align: left;
      padding: var(--space-2) var(--space-3);
      border-bottom: 1px solid var(--color-border);
      word-break: break-all;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3);
    }
  `,
})
export class AboutPage {
  private readonly cookieStorage = inject(CookieStorageService);
  protected readonly consent = inject(CookieConsentService);

  protected readonly team = ['Sebastián Felipe Marlés Betancourt', 'Luis Alejandro Gallego Herrera'];

  /** Cookies actuales del sitio (se leen desde el servicio). */
  protected readonly cookies = signal<CookieEntry[]>(this.cookieStorage.getAll());

  protected refresh(): void {
    this.cookies.set(this.cookieStorage.getAll());
  }

  protected deleteCookie(name: string): void {
    this.cookieStorage.delete(name);
    this.refresh();
  }

  protected resetConsent(): void {
    this.consent.reset();
    this.refresh();
  }
}
