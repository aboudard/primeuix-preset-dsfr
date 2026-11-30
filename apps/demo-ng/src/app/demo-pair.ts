import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

/**
 * Section de démo : rendu PrimeNG + preset à gauche, rendu DSFR de référence
 * à droite. La référence est une iframe isolée (`reference.html#<ref>`) qui
 * charge `dsfr.min.css` et suit le thème de la page.
 */
@Component({
  selector: 'app-demo-pair',
  template: `
    <section [id]="ref()">
      <h2>{{ heading() }}</h2>
      <div class="pair">
        <div class="prime">
          <p class="caption">PrimeNG + preset</p>
          <ng-content />
        </div>
        <div class="dsfr">
          <p class="caption">DSFR (référence)</p>
          <iframe
            [src]="src()"
            [title]="'Référence DSFR : ' + heading()"
          ></iframe>
        </div>
      </div>
    </section>
  `,
  styles: `
    .pair {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
      gap: 2rem;
      align-items: start;
    }
    .prime {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      min-width: 0;
    }
    .caption {
      margin: 0 0 0.5rem;
      font-size: 0.75rem;
      color: var(--p-text-muted-color);
    }
    iframe {
      width: 100%;
      height: 6rem;
      border: 0;
      display: block;
    }
  `,
})
export class DemoPair {
  readonly ref = input.required<string>();
  readonly heading = input.required<string>();
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly src = computed(() =>
    // URL locale et statique (fichier de public/), sûre par construction.
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `reference.html#${this.ref()}`,
    ),
  );
}
