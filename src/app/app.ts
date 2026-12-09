import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { CookieBanner } from './shared/components/cookie-banner/cookie-banner';

/** Componente raíz: layout con navbar y footer reutilizables. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, CookieBanner],
  template: `
    <a class="skip-link" href="#contenido">Saltar al contenido</a>
    <app-navbar />
    <main id="contenido" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
    <app-cookie-banner />
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    main {
      flex: 1;
      outline: none;
    }
    .skip-link {
      position: absolute;
      left: -999px;
      top: 0;
      background: #fff;
      padding: 0.5rem 1rem;
      z-index: 100;
    }
    .skip-link:focus {
      left: 1rem;
    }
  `,
})
export class App {}
