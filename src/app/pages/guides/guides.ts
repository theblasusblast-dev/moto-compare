import { Component } from '@angular/core';
import { GUIDES } from '../../core/data/guides.data';

@Component({
  selector: 'app-guides',
  template: `
    <section class="container page">
      <h1 class="page-title">Guías</h1>
      <p class="muted">Lo básico que todo motociclista debería saber. Toca una guía para abrirla.</p>

      <div class="guides">
        @for (guide of guides; track guide.id; let first = $first) {
          <details class="guide" [open]="first">
            <summary>
              <span>
                <strong>{{ guide.title }}</strong>
                <small class="muted">{{ guide.summary }}</small>
              </span>
            </summary>
            <ul>
              @for (point of guide.points; track point) {
                <li>{{ point }}</li>
              }
            </ul>
          </details>
        }
      </div>
    </section>
  `,
  styles: `
    .guides {
      display: grid;
      gap: var(--space-3);
      max-width: 820px;
    }
    .guide {
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      padding: var(--space-4) var(--space-5);
      background: #fff;
    }
    .guide[open] {
      border-color: var(--color-primary);
    }
    summary {
      cursor: pointer;
      list-style: none;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    summary::-webkit-details-marker {
      display: none;
    }
    summary::after {
      content: '+';
      font-size: 1.4rem;
      color: var(--color-primary);
    }
    .guide[open] summary::after {
      content: '–';
    }
    summary span {
      display: flex;
      flex-direction: column;
    }
    ul {
      margin: var(--space-3) 0 0;
      padding-left: var(--space-5);
    }
    li {
      margin-bottom: var(--space-2);
    }
  `,
})
export class GuidesPage {
  protected readonly guides = GUIDES;
}
