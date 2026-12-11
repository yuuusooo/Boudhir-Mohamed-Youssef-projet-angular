import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { CyclesService } from './cycles.service';

describe('CyclesService', () => {
  let service: CyclesService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(CyclesService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('liste les cycles avec la pagination', () => {
    service.list(2, 50).subscribe();

    const req = http.expectOne((r) => r.url === '/api/cycles');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('page')).toBe('2');
    expect(req.request.params.get('limit')).toBe('50');
    req.flush({ data: [], page: 2, limit: 50, total: 0 });
  });

  it('charge le résumé de capacité d\'un cycle', () => {
    service.summary(3).subscribe();

    const req = http.expectOne('/api/cycles/3/summary');
    expect(req.request.method).toBe('GET');
    req.flush({});
  });

  it('crée un cycle', () => {
    const input = { name: 'Cycle de janvier', startDate: '2027-01-04', endDate: '2027-02-12', capacityDays: 30 };
    service.create(input).subscribe();

    const req = http.expectOne('/api/cycles');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(input);
    req.flush({});
  });
});
