import { Component, Input } from '@angular/core';

import { RequestStatus } from './request.model';
import { StatusLabelPipe } from './status-label.pipe';

@Component({
  selector: 'app-status-badge',
  imports: [StatusLabelPipe],
  template: `<span class="badge" [attr.data-status]="status">{{ status | statusLabel }}</span>`,
  styles: `
    .badge {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      padding: 0.125rem var(--space-2);
      font-size: 0.75rem;
      font-weight: 550;
      color: var(--color-text-muted);
      background: color-mix(in srgb, currentColor 10%, transparent);
      border-radius: var(--radius-sm);
    }
    .badge::before {
      content: '';
      width: 0.375rem;
      height: 0.375rem;
      border-radius: 50%;
      background: currentColor;
    }
    [data-status='estimated'] { color: color-mix(in srgb, var(--color-accent-2) 70%, white); }
    [data-status='accepted'] { color: var(--color-accent); }
    [data-status='deferred'] { color: var(--color-warning); }
    [data-status='rejected'] { color: var(--color-danger); }
  `,
})
export class StatusBadge {
  @Input({ required: true }) status!: RequestStatus;
}
