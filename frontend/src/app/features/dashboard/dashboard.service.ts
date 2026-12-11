import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map, of, switchMap } from 'rxjs';

import { Role } from '../../core/auth/auth.service';
import { Cycle, CycleCapacity } from '../../shared/cycle.model';import { FeatureRequest } from '../../shared/request.model';
import { CyclesService } from '../cycles/cycles.service';
import { RequestsService } from '../requests/requests.service';
import { DashboardData, capacityOf } from './dashboard.stats';

/** Maximum accepté par l'API (même choix que la liste des cycles). */
const PAGE_SIZE = 100;

/** Date locale au format AAAA-MM-JJ, comparable aux dates des cycles. */
export function todayIso(now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function pickActiveCycle(cycles: Cycle[], today: string): Cycle | null {
  const active = cycles.filter((c) => c.startDate <= today && today <= c.endDate);
  active.sort((a, b) => b.startDate.localeCompare(a.startDate));
  return active[0] ?? null;
}

/**
 * Charge une seule fois les cycles et les demandes ; les statistiques s'en déduisent côté client.
 * Seul un stakeholder déclenche une requête de plus (capacité du cycle actif), car il ne voit
 * que ses propres demandes et ne peut donc pas recalculer la capacité utilisée du cycle.
 */
@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly cycles = inject(CyclesService);
  private readonly requests = inject(RequestsService);

  load(role: Role, today = todayIso()): Observable<DashboardData> {
    const scope = role === 'lead' ? 'all' : 'own';

    const cycles$ = this.cycles.list(1, PAGE_SIZE).pipe(
      switchMap((page) => {
        const activeCycle = pickActiveCycle(page.data, today);
        const capacity$: Observable<CycleCapacity | null> =
  scope === 'own' && activeCycle ? this.cycles.capacity(activeCycle.id) : of(null);        return capacity$.pipe(map((capacity) => ({ cycles: page.data, activeCycle, capacity })));
      }),
    );

    return forkJoin({ block: cycles$, requests: this.allRequests() }).pipe(
      map(({ block, requests }) => ({
        scope,
        cycles: block.cycles,
        activeCycle: block.activeCycle,
        activeCapacity: block.capacity ?? (block.activeCycle ? capacityOf(block.activeCycle, requests) : null),
        requests,
      })),
    );
  }

  /** Toutes les demandes visibles : la première page donne le total, les suivantes partent en parallèle. */
  private allRequests(): Observable<FeatureRequest[]> {
    return this.requests.list(1, PAGE_SIZE, null).pipe(
      switchMap((first) => {
        const pageCount = Math.ceil(first.total / PAGE_SIZE);
        if (pageCount <= 1) {
          return of(first.data);
        }
        const others = Array.from({ length: pageCount - 1 }, (_, i) =>
          this.requests.list(i + 2, PAGE_SIZE, null).pipe(map((page) => page.data)),
        );
        return forkJoin(others).pipe(map((pages) => first.data.concat(...pages)));
      }),
    );
  }
}
