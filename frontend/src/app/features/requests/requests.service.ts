import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { API_URL } from '../../core/api';
import { FeatureRequest, Page, RequestInput, RequestStatus } from '../../shared/request.model';

const URL = `${API_URL}/requests`;

@Injectable({ providedIn: 'root' })
export class RequestsService {
  private readonly http = inject(HttpClient);

  list(page: number, limit: number, status: RequestStatus | null): Observable<Page<FeatureRequest>> {
    let params = new HttpParams().set('page', page).set('limit', limit);
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<Page<FeatureRequest>>(URL, { params });
  }

  get(id: number): Observable<FeatureRequest> {
    return this.http.get<FeatureRequest>(`${URL}/${id}`);
  }

  create(input: RequestInput): Observable<FeatureRequest> {
    return this.http.post<FeatureRequest>(URL, input);
  }

  update(id: number, input: RequestInput): Observable<FeatureRequest> {
    return this.http.put<FeatureRequest>(`${URL}/${id}`, input);
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${URL}/${id}`);
  }
}
