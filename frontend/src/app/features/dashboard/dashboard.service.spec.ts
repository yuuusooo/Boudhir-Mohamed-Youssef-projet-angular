import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, TestRequest, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Cycle } from '../../shared/cycle.model';
import { FeatureRequest } from '../../shared/request.model';
import { DashboardService, pickActiveCycle, todayIso } from './dashboard.service';
import { DashboardData } from './dashboard.stats';

const cycle = (id: number, startDate: string, endDate: string): Cycle => ({
  id,
  name: `Cycle ${id}`,
  startDate,
  endDate,
  capacityDays: 30,
  createdAt: '2026-01-01T00:00:00.000Z',
});

const accepted = (id: number, cycleId: number, effortDays: number) =>
  ({ id, title: `Demande ${id}`, status: 'accepted', cycleId, effortDays, score: 10 }) as FeatureRequest;

const page = <T>(data: T[], total = data.length) => ({ data, page: 1, limit: 100, total });

describe('pickActiveCycle', () => {
  const old = cycle(1, '2026-10-01', '2026-11-15');
  const current = cycle(2, '2026-11-16', '2026-12-31');

  it('retient le cycle dont les dates incluent aujourd’hui', () => {
    expect(pickActiveCycle([old, current], '2026-12-11')).toBe(current);
  });

  it('inclut les bornes de début et de fin', () => {
    expect(pickActiveCycle([current], '2026-11-16')).toBe(current);
    expect(pickActiveCycle([current], '2026-12-31')).toBe(current);
  });

  it('renvoie null sans cycle actif', () => {
    expect(pickActiveCycle([old], '2026-12-11')).toBeNull();
    expect(pickActiveCycle([], '2026-12-11')).toBeNull();
  });
});

describe('todayIso', () => {
  it('formate la date locale en AAAA-MM-JJ', () => {
    expect(todayIso(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});

describe('DashboardService', () => {
  let service: DashboardService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(DashboardService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  const cyclesCall = (): TestRequest =>
    http.expectOne((r) => r.url === '/api/cycles' && r.params.get('limit') === '100');

  const requestsCall = (pageNumber: number): TestRequest =>
    http.expectOne(
      (r) =>
        r.url === '/api/requests' &&
        r.params.get('page') === String(pageNumber) &&
        r.params.get('limit') === '100' &&
        !r.params.has('status'),
    );

  it('lead : un chargement des cycles et des demandes, capacité déduite des demandes acceptées', () => {
    let result!: DashboardData;
    service.load('lead', '2026-12-11').subscribe((r) => (result = r));

    cyclesCall().flush(page([cycle(1, '2026-10-01', '2026-11-15'), cycle(2, '2026-11-16', '2026-12-31')]));
    requestsCall(1).flush(page([accepted(1, 2, 5), accepted(2, 2, 7.5), accepted(3, 1, 4)]));

    http.expectNone((r) => r.url.endsWith('/capacity') || r.url.endsWith('/summary'));
    expect(result.scope).toBe('all');
    expect(result.activeCycle?.id).toBe(2);
    expect(result.activeCapacity).toEqual({ cycleId: 2, capacityDays: 30, usedDays: 12.5, remainingDays: 17.5 });
    expect(result.requests.length).toBe(3);
  });

  it('stakeholder : la capacité du cycle actif vient de l’API, car il ne voit que ses demandes', () => {
    let result!: DashboardData;
    service.load('stakeholder', '2026-12-11').subscribe((r) => (result = r));

    cyclesCall().flush(page([cycle(2, '2026-11-16', '2026-12-31')]));
    http.expectOne('/api/cycles/2/capacity').flush({ cycleId: 2, capacityDays: 30, usedDays: 20, remainingDays: 10 });
    requestsCall(1).flush(page([accepted(1, 2, 5)]));

    expect(result.scope).toBe('own');
    expect(result.activeCapacity).toEqual({ cycleId: 2, capacityDays: 30, usedDays: 20, remainingDays: 10 });
  });

  it('sans cycle actif : aucune requête de capacité', () => {
    let result!: DashboardData;
    service.load('stakeholder', '2027-06-01').subscribe((r) => (result = r));

    cyclesCall().flush(page([cycle(2, '2026-11-16', '2026-12-31')]));
    requestsCall(1).flush(page([]));

    http.expectNone((r) => r.url.endsWith('/capacity'));
    expect(result.activeCycle).toBeNull();
    expect(result.activeCapacity).toBeNull();
  });

  it('charge les pages suivantes quand il y a plus de 100 demandes', () => {
    let result!: DashboardData;
    service.load('lead', '2026-12-11').subscribe((r) => (result = r));

    cyclesCall().flush(page([]));
    requestsCall(1).flush(page([accepted(1, 2, 1)], 250));
    requestsCall(2).flush(page([accepted(2, 2, 1)], 250));
    requestsCall(3).flush(page([accepted(3, 2, 1)], 250));

    expect(result.requests.map((r) => r.id)).toEqual([1, 2, 3]);
  });

  it('propage l’erreur d’une requête', () => {
    let failed = false;
    service.load('lead', '2026-12-11').subscribe({ error: () => (failed = true) });

    cyclesCall().flush(null, { status: 500, statusText: 'Server Error' });
    http.match((r) => r.url === '/api/requests');

    expect(failed).toBe(true);
  });
});
