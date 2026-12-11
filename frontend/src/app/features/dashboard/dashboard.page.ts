import { DatePipe } from '@angular/common';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import { ApiError } from '../../core/api';
import { AuthService } from '../../core/auth/auth.service';
import { CapacityBar } from '../../shared/capacity-bar';
import { RequestStatus } from '../../shared/request.model';
import { StatusLabelPipe } from '../../shared/status-label.pipe';
import { DashboardService } from './dashboard.service';
import { DashboardData, buildStats } from './dashboard.stats';
import { DonutChart, DonutSlice } from './donut-chart';
import { ProgressRing } from './progress-ring';

/** Mêmes teintes que StatusBadge : un statut garde sa couleur d'un écran à l'autre. */
const STATUS_COLORS: Record<RequestStatus, string> = {
  submitted: 'var(--color-text-muted)',
  estimated: 'color-mix(in srgb, var(--color-accent-2) 70%, white)',
  accepted: 'var(--color-accent)',
  deferred: 'var(--color-warning)',
  rejected: 'var(--color-danger)',
};

/** Tableau de bord analytique : indicateurs et graphiques dérivés d'un seul chargement, selon le rôle. */
@Component({
  selector: 'app-dashboard-page',
  imports: [DatePipe, RouterLink, CapacityBar, DonutChart, ProgressRing, StatusLabelPipe],
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.css',
})
export class DashboardPage implements OnInit {
  private readonly service = inject(DashboardService);
  private readonly auth = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly statusLabel = new StatusLabelPipe();
  private pending?: Subscription;

  protected readonly isLead = computed(() => this.auth.role() === 'lead');
  protected readonly data = signal<DashboardData | null>(null);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  protected readonly stats = computed(() => {
    const data = this.data();
    return data ? buildStats(data) : null;
  });
  protected readonly activeCycle = computed(() => this.data()?.activeCycle ?? null);
  protected readonly capacity = computed(() => this.data()?.activeCapacity ?? null);
  protected readonly slices = computed<DonutSlice[]>(() =>
    (this.stats()?.byStatus ?? []).map(({ status, count }) => ({
      label: this.statusLabel.transform(status),
      value: count,
      color: STATUS_COLORS[status],
    })),
  );

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    // Annule un chargement en cours (ex. clic sur Réessayer) pour éviter les réponses concurrentes.
    this.pending?.unsubscribe();
    this.loading.set(true);
    this.error.set(null);
    this.pending = this.service
      .load(this.auth.role() ?? 'stakeholder')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.data.set(data);
          this.loading.set(false);
        },
        error: (err: ApiError) => {
          this.error.set(err.message);
          this.loading.set(false);
        },
      });
  }

  protected color(status: RequestStatus): string {
    return STATUS_COLORS[status];
  }
}
