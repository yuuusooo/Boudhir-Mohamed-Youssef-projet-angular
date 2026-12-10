import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `<p>{{ message }}</p><ng-content />`,
  styles: `
    :host {
      display: block;
      padding: var(--space-6) var(--space-4);
      text-align: center;
      color: var(--color-text-muted);
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
  `,
})
export class EmptyState {
  @Input({ required: true }) message!: string;
}
