import { DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';

import { Decision } from '../../shared/request.model';
import { StatusBadge } from '../../shared/status-badge';

/** Historique des décisions d'une demande, de la plus ancienne à la plus récente. */
@Component({
  selector: 'app-decision-log',
  imports: [DatePipe, StatusBadge],
  template: `
    <section class="sheet" aria-label="Journal des décisions">
      <h2>Journal des décisions</h2>

      @if (decisions.length === 0) {
        <p class="muted">Aucune décision consignée.</p>
      } @else {
        <ol>
          @for (entry of decisions; track entry.id) {
            <li>
              <p class="meta">
                <app-status-badge [status]="entry.decision" />
                <span>{{ entry.createdAt | date: 'dd/MM/yyyy HH:mm' }}</span>
                <span>{{ entry.decidedByName }}</span>
                @if (entry.cycleId !== null) {
                  <span>Cycle n° {{ entry.cycleId }}</span>
                }
              </p>
              <p class="reason">{{ entry.reason }}</p>
            </li>
          }
        </ol>
      }
    </section>
  `,
  styles: `
    h2 {
      margin: 0 0 var(--space-4);
      font-size: 1rem;
    }
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li + li {
      margin-top: var(--space-4);
      padding-top: var(--space-4);
      border-top: 1px solid var(--color-border);
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-2) var(--space-4);
      margin: 0 0 var(--space-2);
      color: var(--color-text-muted);
      font-size: 0.8125rem;
    }
    .reason {
      max-width: 65ch;
      margin: 0;
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
  `,
})
export class DecisionLog {
  @Input({ required: true }) decisions!: Decision[];
}
