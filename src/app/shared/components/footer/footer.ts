import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CookieConsentService } from '../../../core/services/cookie-consent.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container footer__inner">
        <a routerLink="/" class="footer__logo">MotoCompare</a>
        <p class="footer__copy">© {{ year }} MotoCompare. Proyecto académico.</p>
        <nav class="footer__links" aria-label="Pie de página">
          <button type="button" class="footer__link" (click)="consent.reset()">Cookies</button>
          <a routerLink="/sobre-el-sitio" class="footer__link">Sobre el sitio</a>
        </nav>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      background: var(--color-primary);
      color: #fff;
    }
    .footer__inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-4);
      min-height: 76px;
      flex-wrap: wrap;
      padding-block: var(--space-4);
    }
    .footer__logo {
      font-weight: 700;
      font-size: 1.15rem;
      text-decoration: none;
    }
    .footer__copy {
      margin: 0;
      opacity: 0.75;
      font-size: 0.92rem;
    }
    .footer__links {
      display: flex;
      gap: var(--space-4);
    }
    .footer__link {
      background: none;
      border: none;
      color: #fff;
      font: 500 0.95rem var(--font-base);
      text-decoration: none;
      cursor: pointer;
      padding: 0;
    }
    .footer__link:hover {
      text-decoration: underline;
    }
    @media (max-width: 640px) {
      .footer__inner {
        flex-direction: column;
        text-align: center;
      }
    }
  `,
})
export class Footer {
  protected readonly consent = inject(CookieConsentService);
  protected readonly year = new Date().getFullYear();
}
