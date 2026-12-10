// Score RICE = portée × impact × (confiance / 100) / effort, arrondi à 2 décimales.
export function computeScore(reach: number, impact: number, confidence: number, effortDays: number): number {
  return Math.round(((reach * impact * confidence) / 100 / effortDays) * 100) / 100;
}
