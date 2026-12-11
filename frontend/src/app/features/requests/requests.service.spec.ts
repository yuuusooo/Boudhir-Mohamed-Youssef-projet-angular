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
    it('récupère une demande par son identifiant', () => {
    service.get(7).subscribe();

    const req = http.expectOne('/api/requests/7');
    expect(req.request.method).toBe('GET');
    req.flush({});
  });

  it('crée une demande', () => {
    const input = {
      title: 'Export CSV',
      problem: 'Export manuel trop long',
      goal: 'Automatiser les exports',
      expectedValue: 'Gain de temps',
      reach: 10,
      impact: 2,
      desiredDeadline: null,
      deadlineReason: null,
    };

    service.create(input).subscribe();

    const req = http.expectOne('/api/requests');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(input);
    req.flush({});
  });

  it('modifie une demande', () => {
    const input = {
      title: 'Export CSV amélioré',
      problem: 'Export manuel trop long',
      goal: 'Automatiser les exports',
      expectedValue: 'Gain de temps',
      reach: 10,
      impact: 2,
      desiredDeadline: null,
      deadlineReason: null,
    };

    service.update(7, input).subscribe();

    const req = http.expectOne('/api/requests/7');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(input);
    req.flush({});
  });
  it('supprime une demande', () => {
    service.remove(7).subscribe();

    const req = http.expectOne('/api/requests/7');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('envoie une estimation', () => {
    service.estimate(7, { effortDays: 3.5, confidence: 80 }).subscribe();

    const req = http.expectOne('/api/requests/7/estimate');
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ effortDays: 3.5, confidence: 80 });
    req.flush({});
  });

  it('consigne une décision et lit le journal', () => {
    service.decide(7, { decision: 'accepted', reason: 'Priorité du trimestre', cycleId: 2 }).subscribe();
    const post = http.expectOne('/api/requests/7/decisions');
    expect(post.request.method).toBe('POST');
    expect(post.request.body).toEqual({ decision: 'accepted', reason: 'Priorité du trimestre', cycleId: 2 });
    post.flush({});

    service.decisions(7).subscribe();
    const get = http.expectOne('/api/requests/7/decisions');
    expect(get.request.method).toBe('GET');
    get.flush({ data: [] });
  });
});
