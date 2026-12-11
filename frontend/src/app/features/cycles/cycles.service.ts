import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { API_URL } from '../../core/api';
import { Cycle, CycleCapacity, CycleInput, CycleSummary } from '../../shared/cycle.model';
import { Page } from '../../shared/request.model';

const URL = `${API_URL}/cycles`;

@Injectable({ providedIn: 'root' })
export class CyclesService {
  private readonly http = inject(HttpClient);

  list(page: number, limit: number): Observable<Page<Cycle>> {
    const params = new HttpParams().set('page', page).set('limit', limit);
    return this.http.get<Page<Cycle>>(URL, { params });
  }

  get(id: number): Observable<Cycle> {
    return this.http.get<Cycle>(`${URL}/${id}`);
  }

  summary(id: number): Observable<CycleSummary> {
    return this.http.get<CycleSummary>(`${URL}/${id}/summary`);
  }

  /** Capacité totale, utilisée et restante : accessible aux deux rôles (contrairement à summary). */
  capacity(id: number): Observable<CycleCapacity> {
    return this.http.get<CycleCapacity>(`${URL}/${id}/capacity`);
  }

  create(input: CycleInput): Observable<Cycle> {
    return this.http.post<Cycle>(URL, input);
  }

  update(id: number, input: CycleInput): Observable<Cycle> {
    return this.http.put<Cycle>(`${URL}/${id}`, input);
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${URL}/${id}`);
  }
}
