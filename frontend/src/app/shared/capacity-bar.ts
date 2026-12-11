import { Component, Input } from '@angular/core';

/** Part de la capacité d'un cycle déjà consommée par les demandes acceptées. */
@Component({
  selector: 'app-capacity-bar',
  template: `
    <div
      class="track"
      role="progressbar"
      aria-label="Capacité utilisée"
      aria-valuemin="0"
      [attr.aria-valuemax]="capacity"
      [attr.aria-valuenow]="used"
    >
      <div class="fill" [style.width.%]="percent"></div>
    </div>
    <p class="legend"><strong class="readout">{{ used }}</strong> / {{ capacity }} jours-hommes</p>
  `,
  styles: `
    .track {
      height: 0.5rem;
      overflow: hidden;
      background: var(--color-elevated);
      border-radius: var(--radius-sm);
    }
    .fill {
      height: 100%;
      background: linear-gradient(90deg, var(--color-accent), var(--color-accent-2));
    }
    .legend {
      margin: var(--space-2) 0 0;
      font-size: 0.875rem;
    }
  `,
})
export class CapacityBar {
  @Input({ required: true }) used!: number;
  @Input({ required: true }) capacity!: number;

  protected get percent(): number {
    return (this.used / this.capacity) * 100;
  }
}
