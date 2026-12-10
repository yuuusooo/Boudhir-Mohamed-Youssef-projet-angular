import { DatePipe } from '@angular/common';
import { Component, Input, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { ApiError } from '../../core/api';
import { AuthService } from '../../core/auth/auth.service';
import { FeatureRequest } from '../../shared/request.model';
import { StatusBadge } from '../../shared/status-badge';
import { RequestsService } from './requests.service';

@Component({
  selector: 'app-request-detail-page',
  imports: [DatePipe, RouterLink, StatusBadge],
  templateUrl: './request-detail.page.html',
  styleUrl: './request-detail.page.css',
})
export class RequestDetailPage implements OnInit {
  @Input({ required: true }) id!: string;

  private readonly service = inject(RequestsService);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  protected readonly request = signal<FeatureRequest | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly editable = computed(
    () => this.auth.role() === 'stakeholder' && this.request()?.status === 'submitted',
  );

  ngOnInit(): void {
    this.service.get(Number(this.id)).subscribe({
      next: (request) => this.request.set(request),
      error: (err: ApiError) => this.error.set(err.message),
    });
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
}
