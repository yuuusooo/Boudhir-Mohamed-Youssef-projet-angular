import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ApiError } from '../../core/api';
import { AuthService } from '../../core/auth/auth.service';
import { Cycle } from '../../shared/cycle.model';
import { EmptyState } from '../../shared/empty-state';
import { CyclesService } from './cycles.service';

@Component({
  selector: 'app-cycle-list-page',
  imports: [DatePipe, RouterLink, EmptyState],
  templateUrl: './cycle-list.page.html',
  styleUrl: './cycle-list.page.css',
})
export class CycleListPage implements OnInit {
  private readonly service = inject(CyclesService);
  private readonly auth = inject(AuthService);

  protected readonly isLead = computed(() => this.auth.role() === 'lead');
  protected readonly cycles = signal<Cycle[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.load();
  }

  protected remove(cycle: Cycle): void {
    if (!confirm(`Supprimer le cycle « ${cycle.name} » ?`)) {
      return;
    }
    this.service.remove(cycle.id).subscribe({
      next: () => this.load(),
      error: (err: ApiError) => this.error.set(err.message),
    });
  }

  private load(): void {
    this.loading.set(true);
    this.error.set(null);
    // Les cycles sont peu nombreux : une seule page de 100 (maximum de l'API) suffit.
    this.service.list(1, 100).subscribe({
      next: (res) => {
        this.cycles.set(res.data);
        this.loading.set(false);
      },
      error: (err: ApiError) => {
        this.error.set(err.message);
        this.loading.set(false);
      },
    });
  }
}
