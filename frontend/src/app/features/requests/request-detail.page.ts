import { DatePipe } from '@angular/common';
import { Component, Input, OnChanges, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { ApiError } from '../../core/api';
import { AuthService } from '../../core/auth/auth.service';
import { Decision, FeatureRequest } from '../../shared/request.model';
import { StatusBadge } from '../../shared/status-badge';
import { DecisionForm } from './decision-form';
import { DecisionLog } from './decision-log';
import { EstimateForm } from './estimate-form';
import { RequestsService } from './requests.service';

@Component({
  selector: 'app-request-detail-page',
  imports: [DatePipe, RouterLink, StatusBadge, EstimateForm, DecisionForm, DecisionLog],
  templateUrl: './request-detail.page.html',
  styleUrl: './request-detail.page.css',
})
export class RequestDetailPage implements OnChanges {
  @Input({ required: true }) id!: string;

  private readonly service = inject(RequestsService);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  protected readonly request = signal<FeatureRequest | null>(null);
  protected readonly decisions = signal<Decision[]>([]);
  protected readonly error = signal<string | null>(null);
  protected readonly editable = computed(
    () => this.auth.role() === 'stakeholder' && this.request()?.status === 'submitted',
  );
  // Confort d'interface : l'API reste juge (403 / 409) pour les rôles et les statuts.
  private readonly isLead = computed(() => this.auth.role() === 'lead');
  protected readonly canEstimate = computed(() => {
    const status = this.request()?.status;
    return this.isLead() && status !== undefined && status !== 'accepted' && status !== 'rejected';
  });
  protected readonly canDecide = computed(() => {
    const status = this.request()?.status;
    return this.isLead() && status !== undefined && status !== 'rejected';
  });

  // ngOnChanges et non ngOnInit : un lien vers une autre demande réutilise ce composant.
  ngOnChanges(): void {
    this.request.set(null);
    this.decisions.set([]);
    this.loadRequest();
    this.loadDecisions();
  }

  protected onEstimated(request: FeatureRequest): void {
    this.request.set(request);
  }

  protected onDecided(): void {
    this.loadRequest();
    this.loadDecisions();
  }

  protected remove(): void {
    if (!confirm('Supprimer cette demande ?')) {
      return;
    }
    this.service.remove(Number(this.id)).subscribe({
      next: () => this.router.navigate(['/demandes']),
      error: (err: ApiError) => this.error.set(err.message),
    });
  }

  private loadRequest(): void {
    this.error.set(null);
    this.service.get(Number(this.id)).subscribe({
      next: (request) => this.request.set(request),
      error: (err: ApiError) => this.error.set(err.message),
    });
  }

  private loadDecisions(): void {
    this.service.decisions(Number(this.id)).subscribe({
      next: (res) => this.decisions.set(res.data),
      error: (err: ApiError) => this.error.set(err.message),
    });
  }
}
