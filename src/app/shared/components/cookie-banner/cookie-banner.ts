import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CookieConsentService } from '../../../core/services/cookie-consent.service';

/** Banner de aceptación de cookies. Se muestra hasta que el usuario decide. */
@Component({
  selector: 'app-cookie-banner',
  imports: [RouterLink],
  template: `
    @if (consent.pending()) {
      <section class="banner" role="dialog" aria-live="polite" aria-labelledby="cookies-titulo">
        <div class="banner__text">
          <h2 id="cookies-titulo">🍪 Usamos cookies</h2>
          <p>
            Las necesarias mantienen tu sesión iniciada. Si aceptas todas, también recordamos tu
            correo y la última ciudad que buscaste.
            <a routerLink="/sobre-el-sitio">Ver detalle</a>
          </p>
        </div>
        <div class="banner__actions">
          <button type="button" class="btn btn-outline" (click)="consent.acceptNecessary()">
            Solo necesarias
          </button>
          <button type="button" class="btn btn-primary" (click)="consent.acceptAll()">
            Aceptar todas
          </button>
        </div>
      </section>
    }
  `,
  styles: `
    .banner {
      position: fixed;
      left: 50%;
      bottom: var(--space-4);
      transform: translateX(-50%);
      width: min(100% - 2rem, 860px);
      display: flex;
      align-items: center;
      gap: var(--space-5);
      padding: var(--space-4) var(--space-5);
      background: #fff;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lift);
      z-index: 60;
    }
    h2 {
      font-size: 1.05rem;
      margin: 0 0 var(--space-1);
    }
    p {
      margin: 0;
      color: var(--color-muted);
      font-size: 0.92rem;
    }
    .banner__actions {
      display: flex;
      gap: var(--space-2);
      flex-shrink: 0;
    }
    @media (max-width: 700px) {
      .banner {
        flex-direction: column;
        align-items: stretch;
      }
      .banner__actions .btn {
        flex: 1;
      }
    }
  `,
})
export class CookieBanner {
  protected readonly consent = inject(CookieConsentService);
}
