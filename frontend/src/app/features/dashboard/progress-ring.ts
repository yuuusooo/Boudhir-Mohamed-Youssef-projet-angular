import { Component, Input } from '@angular/core';

/** Anneau de progression : part de `max` déjà consommée par `value`. Passe en alerte à partir de 90 %. */
@Component({
  selector: 'app-progress-ring',
  template: `
    <svg
      viewBox="0 0 42 42"
      role="progressbar"
      aria-label="Capacité utilisée"
      aria-valuemin="0"
      aria-valuemax="100"
      [attr.aria-valuenow]="percent"
    >
      <circle class="track" cx="21" cy="21" r="15.9155" />
      <circle
        class="fill"
        [class.high]="percent >= 90"
        cx="21"
        cy="21"
        r="15.9155"
        [attr.stroke-dasharray]="dash"
        stroke-dashoffset="25"
      />
      <text class="value" x="21" y="22.5">{{ percent }} %</text>
      <text class="caption" x="21" y="27">utilisée</text>
    </svg>
  `,
  styles: `
    :host {
      display: block;
      width: 9rem;
      flex: none;
    }
    svg {
      display: block;
      width: 100%;
    }
    circle {
      fill: none;
      stroke-width: 4;
    }
    .track {
      stroke: var(--color-elevated);
    }
    .fill {
      stroke: var(--color-accent);
    }
    .fill.high {
      stroke: var(--color-warning);
    }
    text {
      text-anchor: middle;
      fill: var(--color-text);
    }
    .value {
      font-size: 6.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .caption {
      font-size: 2.6px;
      fill: var(--color-text-muted);
    }
  `,
})
export class ProgressRing {
  @Input({ required: true }) value!: number;
  @Input({ required: true }) max!: number;

  private get ratio(): number {
    return this.max > 0 ? Math.min(Math.max(this.value / this.max, 0), 1) : 0;
  }

  protected get percent(): number {
    return Math.round(this.ratio * 100);
  }

  protected get dash(): string {
    const filled = this.ratio * 100;
    return `${filled} ${100 - filled}`;
  }
}
