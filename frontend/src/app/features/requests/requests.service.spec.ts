import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { RequestsService } from './requests.service';

describe('RequestsService', () => {
  let service: RequestsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(RequestsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('envoie la pagination et le filtre de statut', () => {
    service.list(2, 10, 'accepted').subscribe();

    const req = http.expectOne((r) => r.url === '/api/requests');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.toString()).toBe('page=2&limit=10&status=accepted');
    req.flush({ data: [], page: 2, limit: 10, total: 0 });
  });

  it('supprime une demande', () => {
    service.remove(7).subscribe();

    const req = http.expectOne('/api/requests/7');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
