import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="container page nf">
      <p class="nf__code" aria-hidden="true">404</p>
      <h1>Te saliste de la ruta</h1>
      <p class="muted">La página que buscas no existe o cambió de dirección.</p>
      <a routerLink="/" class="btn btn-primary">Volver al inicio</a>
    </section>
  `,
  styles: `
    .nf {
      text-align: center;
      padding-block: var(--space-7);
    }
    .nf__code {
      font-size: clamp(5rem, 18vw, 9rem);
      font-weight: 800;
      margin: 0;
      color: var(--color-primary);
      line-height: 1;
    }
  `,
})
export class NotFoundPage {}
