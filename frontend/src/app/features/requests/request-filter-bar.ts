import { Component, EventEmitter, Input, Output } from '@angular/core';

import { REQUEST_STATUSES, RequestStatus } from '../../shared/request.model';
import { StatusLabelPipe } from '../../shared/status-label.pipe';

@Component({
  selector: 'app-request-filter-bar',
  imports: [StatusLabelPipe],
  template: `
    <div class="filters" role="group" aria-label="Filtrer par statut">
      <button type="button" [attr.aria-pressed]="status === null" (click)="statusChange.emit(null)">Toutes</button>
      @for (option of statuses; track option) {
        <button type="button" [attr.aria-pressed]="status === option" (click)="statusChange.emit(option)">
          {{ option | statusLabel }}
        </button>
      }
    </div>
  `,
  styles: `
    .filters {
      display: inline-flex;
      max-width: 100%;
      gap: var(--space-1);
      margin-bottom: var(--space-4);
      padding: var(--space-1);
      overflow-x: auto;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
    button {
      flex: none;
      min-height: 2rem;
      padding: 0 var(--space-3);
      font: inherit;
      font-size: 0.8125rem;
      font-weight: 500;
      color: var(--color-text-muted);
      background: transparent;
      border: 0;
      border-radius: var(--radius-sm);
      cursor: pointer;
      transition:
        color var(--transition),
        background-color var(--transition);
    }
    button:hover {
      color: var(--color-text);
    }
    button:focus-visible {
      outline-offset: -2px;
    }
    button[aria-pressed='true'] {
      color: var(--color-text);
      background: var(--color-elevated);
      box-shadow: inset 0 -2px 0 var(--color-accent);
    }
  `,
})
export class RequestFilterBar {
  @Input({ required: true }) status!: RequestStatus | null;
  @Output() readonly statusChange = new EventEmitter<RequestStatus | null>();
  protected readonly statuses = REQUEST_STATUSES;
}
