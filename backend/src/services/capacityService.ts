import type { RequestRow } from "../repositories/requestRepository";

// Les jours-hommes ont une décimale : on compare en dixièmes (entiers) pour éviter 0,1 + 0,2 ≠ 0,3.
export const tenths = (days: number) => Math.round(days * 10);
export const fromTenths = (value: number) => value / 10;

export function usedTenths(accepted: RequestRow[]): number {
  return accepted.reduce((sum, r) => sum + tenths(r.effort_days ?? 0), 0);
}

// Heuristique gloutonne : reporter d'abord les demandes acceptées de plus faible score,
// jusqu'à libérer `overflow` dixièmes de jour. Liste vide si aucun report ne suffit.
export function suggestReports(accepted: RequestRow[], overflow: number) {
  const suggestions: { id: number; title: string; effortDays: number | null; score: number | null }[] = [];
  let freed = 0;
  const byScore = [...accepted].sort((a, b) => (a.score ?? 0) - (b.score ?? 0) || a.id - b.id);
  for (const r of byScore) {
    if (freed >= overflow) break;
    suggestions.push({ id: r.id, title: r.title, effortDays: r.effort_days, score: r.score });
    freed += tenths(r.effort_days ?? 0);
  }
  return freed >= overflow ? suggestions : [];
}
