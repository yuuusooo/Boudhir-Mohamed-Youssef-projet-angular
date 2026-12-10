import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';
import { EmptyState } from '../../shared/empty-state';
import { FeatureRequest } from '../../shared/request.model';
import { RequestCard } from './request-card';
import { RequestFilterBar } from './request-filter-bar';
import { RequestsStore } from './requests.store';

@Component({
  selector: 'app-request-list-page',
  imports: [RouterLink, EmptyState, RequestCard, RequestFilterBar],
  templateUrl: './request-list.page.html',
  styleUrl: './request-list.page.css',
})
export class RequestListPage implements OnInit {
  protected readonly store = inject(RequestsStore);
  private readonly auth = inject(AuthService);

  protected readonly isStakeholder = computed(() => this.auth.role() === 'stakeholder');

  ngOnInit(): void {
    this.store.load();
  }

  // Un stakeholder ne reçoit que ses propres demandes : le statut suffit.
  protected canEdit(request: FeatureRequest): boolean {
    return this.isStakeholder() && request.status === 'submitted';
  }

  protected remove(id: number): void {
    if (confirm('Supprimer cette demande ?')) {
      this.store.remove(id);
    }
  }
}
