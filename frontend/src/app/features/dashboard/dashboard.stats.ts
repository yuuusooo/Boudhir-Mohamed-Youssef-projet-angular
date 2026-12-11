import { Cycle, CycleCapacity } from '../../shared/cycle.model';
import { FeatureRequest, REQUEST_STATUSES, RequestStatus } from '../../shared/request.model';

/** 'all' : le lead reçoit toutes les demandes ; 'own' : l'API ne renvoie à un stakeholder que les siennes. */
export type DashboardScope = 'all' | 'own';

/** Données brutes du tableau de bord : tout le reste en est dérivé, sans requête supplémentaire. */
export interface DashboardData {
  scope: DashboardScope;
  cycles: Cycle[];
  activeCycle: Cycle | null;
  activeCapacity: CycleCapacity | null;
  requests: FeatureRequest[];
}

export type DecisionStatus = 'accepted' | 'deferred' | 'rejected';
export type StatusCounts = Record<RequestStatus, number>;

export const DECISION_STATUSES: readonly DecisionStatus[] = ['accepted', 'deferred', 'rejected'];
export const MAX_COMPARED_CYCLES = 6;

export interface StatusSlice {
  status: RequestStatus;
  count: number;
}

export interface DecisionShare {
  status: DecisionStatus;
  count: number;
  /** Part des demandes décidées (acceptées, reportées ou rejetées), en %. */
  percent: number;
}

export interface StatusScore {
  status: RequestStatus;
  average: number;
  count: number;
  /** Longueur de la barre par rapport au meilleur score moyen, en %. */
  widthPercent: number;
}

export interface CycleUsage {
  cycle: Cycle;
  capacity: CycleCapacity;
  active: boolean;
}

export interface DashboardStats {
  total: number;
  counts: StatusCounts;
  /** Demandes sans décision : soumises ou estimées. */
  pending: number;
  /** Demandes décidées : acceptées, reportées ou rejetées. */
  decided: number;
  /** Acceptées / décidées, en % ; null tant qu'aucune décision n'a été prise. */
  acceptancePercent: number | null;
  /** Moyenne des seuls scores renseignés ; null si aucune demande n'est estimée. */
  averageScore: number | null;
  scoredCount: number;
  byStatus: StatusSlice[];
  decisions: DecisionShare[];
  scoreByStatus: StatusScore[];
  /** Comparaison des cycles : lead uniquement (un stakeholder ne voit pas les demandes des autres). */
  cycleUsage: CycleUsage[];
  hiddenCycles: number;
}

// Même arrondi au dixième que capacityService côté API : évite 0,1 + 0,2 ≠ 0,3.
const tenths = (days: number) => Math.round(days * 10);
const round2 = (value: number) => Math.round(value * 100) / 100;

function average(values: number[]): number | null {
  return values.length > 0 ? round2(values.reduce((sum, v) => sum + v, 0) / values.length) : null;
}

/** Règle du backend : la capacité utilisée d'un cycle est la somme des efforts de ses demandes acceptées. */
export function capacityOf(cycle: Cycle, requests: FeatureRequest[]): CycleCapacity {
  const used = requests
    .filter((r) => r.status === 'accepted' && r.cycleId === cycle.id)
    .reduce((sum, r) => sum + tenths(r.effortDays ?? 0), 0);
  return {
    cycleId: cycle.id,
    capacityDays: cycle.capacityDays,
    usedDays: used / 10,
    remainingDays: (tenths(cycle.capacityDays) - used) / 10,
  };
}

export function countByStatus(requests: FeatureRequest[]): StatusCounts {
  const counts = Object.fromEntries(REQUEST_STATUSES.map((status) => [status, 0])) as StatusCounts;
  for (const request of requests) {
    counts[request.status] += 1;
  }
  return counts;
}

export function buildStats(data: DashboardData): DashboardStats {
  const { requests } = data;
  const counts = countByStatus(requests);
  const decided = counts.accepted + counts.deferred + counts.rejected;
  const percentOfDecided = (count: number) => (decided > 0 ? Math.round((count / decided) * 100) : 0);

  const scored = requests.filter((r) => r.score !== null);
  const averages = REQUEST_STATUSES.flatMap((status): { status: RequestStatus; average: number; count: number }[] => {
    const scores = scored.filter((r) => r.status === status).map((r) => r.score as number);
    const mean = average(scores);
    return mean === null ? [] : [{ status, average: mean, count: scores.length }];
  });
  const best = Math.max(0, ...averages.map((a) => a.average));

  const cycles = [...data.cycles].sort((a, b) => b.startDate.localeCompare(a.startDate));
  const cycleUsage: CycleUsage[] =
    data.scope === 'all'
      ? cycles.slice(0, MAX_COMPARED_CYCLES).map((cycle) => ({
          cycle,
          capacity: capacityOf(cycle, requests),
          active: cycle.id === data.activeCycle?.id,
        }))
      : [];

  return {
    total: requests.length,
    counts,
    pending: counts.submitted + counts.estimated,
    decided,
    acceptancePercent: decided > 0 ? percentOfDecided(counts.accepted) : null,
    averageScore: average(scored.map((r) => r.score as number)),
    scoredCount: scored.length,
    byStatus: REQUEST_STATUSES.map((status) => ({ status, count: counts[status] })),
    decisions: DECISION_STATUSES.map((status) => ({
      status,
      count: counts[status],
      percent: percentOfDecided(counts[status]),
    })),
    scoreByStatus: averages.map((a) => ({ ...a, widthPercent: best > 0 ? Math.round((a.average / best) * 100) : 0 })),
    cycleUsage,
    hiddenCycles: data.scope === 'all' ? Math.max(0, cycles.length - MAX_COMPARED_CYCLES) : 0,
  };
}
