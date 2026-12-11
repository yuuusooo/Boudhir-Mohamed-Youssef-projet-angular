import { Cycle } from '../../shared/cycle.model';
import { FeatureRequest, RequestStatus } from '../../shared/request.model';
import { DashboardData, MAX_COMPARED_CYCLES, buildStats, capacityOf, countByStatus } from './dashboard.stats';

const cycle = (id: number, startDate: string, capacityDays: number): Cycle => ({
  id,
  name: `Cycle ${id}`,
  startDate,
  endDate: '2030-01-01',
  capacityDays,
  createdAt: '',
});

const request = (id: number, status: RequestStatus, score: number | null, extra: Partial<FeatureRequest> = {}) =>
  ({ id, status, score, cycleId: null, effortDays: null, ...extra }) as FeatureRequest;

const data = (requests: FeatureRequest[], extra: Partial<DashboardData> = {}): DashboardData => ({
  scope: 'all',
  cycles: [],
  activeCycle: null,
  activeCapacity: null,
  requests,
  ...extra,
});

describe('capacityOf', () => {
  const c = cycle(2, '2026-11-16', 30);

  it('additionne uniquement l’effort des demandes acceptées du cycle', () => {
    const requests = [
      request(1, 'accepted', 10, { cycleId: 2, effortDays: 5 }),
      request(2, 'accepted', 10, { cycleId: 2, effortDays: 7.5 }),
      request(3, 'accepted', 10, { cycleId: 9, effortDays: 4 }),
      request(4, 'estimated', 10, { cycleId: null, effortDays: 3 }),
      request(5, 'deferred', 10, { cycleId: null, effortDays: 3 }),
    ];
    expect(capacityOf(c, requests)).toEqual({ cycleId: 2, capacityDays: 30, usedDays: 12.5, remainingDays: 17.5 });
  });

  it('calcule au dixième, comme le backend (0,1 + 0,2 = 0,3)', () => {
    const requests = [
      request(1, 'accepted', 1, { cycleId: 2, effortDays: 0.1 }),
      request(2, 'accepted', 1, { cycleId: 2, effortDays: 0.2 }),
    ];
    const result = capacityOf(cycle(2, '2026-11-16', 1), requests);
    expect(result.usedDays).toBe(0.3);
    expect(result.remainingDays).toBe(0.7);
  });

  it('un cycle sans demande acceptée est entièrement disponible', () => {
    expect(capacityOf(c, [])).toEqual({ cycleId: 2, capacityDays: 30, usedDays: 0, remainingDays: 30 });
  });
});

describe('countByStatus', () => {
  it('compte chaque statut existant, y compris à zéro', () => {
    const counts = countByStatus([request(1, 'submitted', null), request(2, 'accepted', 3), request(3, 'accepted', 4)]);
    expect(counts).toEqual({ submitted: 1, estimated: 0, accepted: 2, deferred: 0, rejected: 0 });
  });
});

describe('buildStats', () => {
  const requests = [
    request(1, 'submitted', null),
    request(2, 'estimated', 10),
    request(3, 'accepted', 20, { cycleId: 2, effortDays: 5 }),
    request(4, 'accepted', 40, { cycleId: 2, effortDays: 7 }),
    request(5, 'deferred', 5),
    request(6, 'rejected', null),
  ];

  it('calcule les indicateurs à partir des demandes', () => {
    const stats = buildStats(data(requests));
    expect(stats.total).toBe(6);
    expect(stats.counts).toEqual({ submitted: 1, estimated: 1, accepted: 2, deferred: 1, rejected: 1 });
    expect(stats.pending).toBe(2);
    expect(stats.decided).toBe(4);
    expect(stats.acceptancePercent).toBe(50);
    expect(stats.byStatus.map((s) => s.count)).toEqual([1, 1, 2, 1, 1]);
  });

  it('ignore les demandes sans score dans la moyenne RICE', () => {
    const stats = buildStats(data(requests));
    expect(stats.scoredCount).toBe(4);
    expect(stats.averageScore).toBe(18.75);
  });

  it('compare le score moyen par statut, sans statut sans score', () => {
    const rows = buildStats(data(requests)).scoreByStatus;
    expect(rows.map((r) => [r.status, r.average, r.count])).toEqual([
      ['estimated', 10, 1],
      ['accepted', 30, 2],
      ['deferred', 5, 1],
    ]);
    expect(rows.map((r) => r.widthPercent)).toEqual([33, 100, 17]);
  });

  it('répartit les décisions en part des demandes décidées', () => {
    const rows = buildStats(data(requests)).decisions;
    expect(rows.map((r) => [r.status, r.count, r.percent])).toEqual([
      ['accepted', 2, 50],
      ['deferred', 1, 25],
      ['rejected', 1, 25],
    ]);
  });

  it('sans aucune demande : pas de division par zéro, taux et moyenne absents', () => {
    const stats = buildStats(data([]));
    expect(stats.total).toBe(0);
    expect(stats.pending).toBe(0);
    expect(stats.acceptancePercent).toBeNull();
    expect(stats.averageScore).toBeNull();
    expect(stats.scoreByStatus).toEqual([]);
    expect(stats.decisions.map((r) => r.percent)).toEqual([0, 0, 0]);
  });

  it('sans décision : le taux d’acceptation reste absent même avec des demandes en attente', () => {
    const stats = buildStats(data([request(1, 'submitted', null), request(2, 'estimated', 8)]));
    expect(stats.acceptancePercent).toBeNull();
    expect(stats.averageScore).toBe(8);
  });

  describe('comparaison des cycles', () => {
    const cycles = [cycle(1, '2026-01-01', 20), cycle(2, '2026-11-16', 30)];

    it('lead : cycles du plus récent au plus ancien, avec capacité utilisée et cycle actif', () => {
      const stats = buildStats(data(requests, { cycles, activeCycle: cycles[1] }));
      expect(stats.cycleUsage.map((u) => [u.cycle.id, u.capacity.usedDays, u.active])).toEqual([
        [2, 12, true],
        [1, 0, false],
      ]);
      expect(stats.hiddenCycles).toBe(0);
    });

    it('stakeholder : aucune comparaison (il ne voit pas les demandes des autres)', () => {
      const stats = buildStats(data(requests, { scope: 'own', cycles, activeCycle: cycles[1] }));
      expect(stats.cycleUsage).toEqual([]);
      expect(stats.hiddenCycles).toBe(0);
    });

    it('limite le nombre de cycles affichés et signale les autres', () => {
      const many = Array.from({ length: MAX_COMPARED_CYCLES + 2 }, (_, i) => cycle(i + 1, `2026-0${(i % 9) + 1}-01`, 10));
      const stats = buildStats(data([], { cycles: many }));
      expect(stats.cycleUsage.length).toBe(MAX_COMPARED_CYCLES);
      expect(stats.hiddenCycles).toBe(2);
    });
  });
});
