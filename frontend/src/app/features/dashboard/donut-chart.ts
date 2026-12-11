import { Component, Input } from '@angular/core';

export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

interface Arc {
  label: string;
  color: string;
  dash: string;
  offset: number;
}

// Rayon choisi pour une circonférence de 100 : une part de x % se trace avec un trait de x unités.
const GAP = 0.6;

/** Anneau de répartition avec légende (libellé, valeur, pourcentage). */
@Component({
  selector: 'app-donut-chart',
  template: `
    <div class="chart">
      <svg viewBox="0 0 42 42" role="img" [attr.aria-label]="summary">
        <circle class="track" cx="21" cy="21" r="15.9155" />
        @for (arc of arcs; track arc.label) {
          <circle
            class="arc"
            cx="21"
            cy="21"
            r="15.9155"
            [attr.stroke-dasharray]="arc.dash"
            [attr.stroke-dashoffset]="arc.offset"
            [style.stroke]="arc.color"
          />
        }
        <text class="total" x="21" y="22.5">{{ total }}</text>
        <text class="caption" x="21" y="27">{{ centerLabel }}</text>
      </svg>
      <ul class="legend">
        @for (slice of slices; track slice.label) {
          <li>
            <span class="dot" [style.background]="slice.color"></span>
            <span class="name">{{ slice.label }}</span>
            <strong class="num">{{ slice.value }}</strong>
            <span class="pct muted">{{ percent(slice.value) }} %</span>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    .chart {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-5);
    }
    svg {
      width: 10rem;
      height: 10rem;
      flex: none;
    }
    circle {
      fill: none;
      stroke-width: 5;
    }
    .track {
      stroke: var(--color-elevated);
    }
    text {
      text-anchor: middle;
      fill: var(--color-text);
    }
    .total {
      font-size: 7px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .caption {
      font-size: 2.6px;
      fill: var(--color-text-muted);
    }
    .legend {
      flex: 1;
      min-width: 12rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto 3rem;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-2) 0;
      font-size: 0.875rem;
    }
    li + li {
      border-top: 1px solid var(--color-border);
    }
    .dot {
      width: 0.5rem;
      height: 0.5rem;
      border-radius: 50%;
    }
    .num,
    .pct {
      font-variant-numeric: tabular-nums;
      text-align: right;
    }
    .pct {
      font-size: 0.8125rem;
    }
  `,
})
export class DonutChart {
  @Input({ required: true }) slices!: DonutSlice[];
  @Input() centerLabel = '';

  protected get total(): number {
    return this.slices.reduce((sum, slice) => sum + slice.value, 0);
  }

  protected get summary(): string {
    return 'Répartition : ' + this.slices.map((s) => `${s.label} ${s.value}`).join(', ');
  }

  protected get arcs(): Arc[] {
    const total = this.total;
    const visible = this.slices.filter((s) => s.value > 0);
    if (total === 0) {
      return [];
    }
    const gap = visible.length > 1 ? GAP : 0;
    let start = 0;
    return visible.map((slice) => {
      const length = (slice.value / total) * 100;
      const drawn = Math.max(length - gap, 0.01);
      const arc = {
        label: slice.label,
        color: slice.color,
        dash: `${drawn} ${100 - drawn}`,
        // 25 : le tracé démarre à midi ; la moitié du vide est reportée avant chaque arc
        offset: 25 - start - gap / 2,
      };
      start += length;
      return arc;
    });
  }

  protected percent(value: number): number {
    const total = this.total;
    return total > 0 ? Math.round((value / total) * 100) : 0;
  }
}
