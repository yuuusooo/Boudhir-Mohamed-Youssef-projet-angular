import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ApiError } from '../../core/api';
import { CapacityBar } from '../../shared/capacity-bar';
import { CycleSummary } from '../../shared/cycle.model';
import { EmptyState } from '../../shared/empty-state';
import { StatusBadge } from '../../shared/status-badge';
import { CyclesService } from './cycles.service';

/** Tableau de bord d'un cycle : capacité consommée, demandes acceptées, file d'attente. */
@Component({
  selector: 'app-cycle-dashboard-page',
  imports: [DatePipe, NgTemplateOutlet, RouterLink, CapacityBar, EmptyState, StatusBadge],
  templateUrl: './cycle-dashboard.page.html',
  styleUrl: './cycle-dashboard.page.css',
})
export class CycleDashboardPage implements OnInit {
  @Input({ required: true }) id!: string;

  private readonly service = inject(CyclesService);

  protected readonly summary = signal<CycleSummary | null>(null);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.service.summary(Number(this.id)).subscribe({
      next: (summary) => this.summary.set(summary),
      error: (err: ApiError) => this.error.set(err.message),
    });
  }
}
