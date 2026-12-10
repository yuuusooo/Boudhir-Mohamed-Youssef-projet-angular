import { Injectable, computed, inject, signal } from '@angular/core';
import { Subscription } from 'rxjs';

import { ApiError } from '../../core/api';
import { FeatureRequest, RequestStatus } from '../../shared/request.model';
import { RequestsService } from './requests.service';

const LIMIT = 10;

/** État de la liste des demandes. */
@Injectable({ providedIn: 'root' })
export class RequestsStore {
  private readonly service = inject(RequestsService);
  private pending?: Subscription;

  readonly items = signal<FeatureRequest[]>([]);
  readonly total = signal(0);
  readonly page = signal(1);
  readonly status = signal<RequestStatus | null>(null);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.total() / LIMIT)));
  readonly isEmpty = computed(() => !this.loading() && !this.error() && this.items().length === 0);

  load(): void {
    // Annule la requête précédente : une réponse en retard ne doit pas écraser le filtre courant.
    this.pending?.unsubscribe();
    this.loading.set(true);
    this.error.set(null);
    this.pending = this.service.list(this.page(), LIMIT, this.status()).subscribe({
      next: (res) => {
        this.items.set(res.data);
        this.total.set(res.total);
        this.loading.set(false);
      },
      error: (err: ApiError) => this.fail(err),
    });
  }

  setStatus(status: RequestStatus | null): void {
    this.status.set(status);
    this.page.set(1);
    this.load();
  }

  setPage(page: number): void {
    this.page.set(page);
    this.load();
  }

  remove(id: number): void {
    this.service.remove(id).subscribe({
      next: () => {
        // Dernier élément d'une page : revenir à la précédente.
        if (this.items().length === 1 && this.page() > 1) {
          this.page.update((page) => page - 1);
        }
        this.load();
      },
      error: (err: ApiError) => this.fail(err),
    });
  }

  private fail(err: ApiError): void {
    this.error.set(err.message);
    this.loading.set(false);
  }
}
