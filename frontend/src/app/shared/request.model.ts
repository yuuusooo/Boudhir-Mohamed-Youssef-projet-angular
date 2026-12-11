export const REQUEST_STATUSES = ['submitted', 'estimated', 'accepted', 'deferred', 'rejected'] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export const IMPACTS = [0.25, 0.5, 1, 2, 3];

export interface RequestInput {
  title: string;
  problem: string;
  goal: string;
  expectedValue: string | null;
  reach: number;
  impact: number;
  desiredDeadline: string | null;
  deadlineReason: string | null;
}

export interface FeatureRequest extends RequestInput {
  id: number;
  requesterId: number;
  cycleId: number | null;
  effortDays: number | null;
  confidence: number | null;
  score: number | null;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Page<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}

export const CONFIDENCES = [50, 80, 100];

export interface EstimateInput {
  effortDays: number;
  confidence: number;
}

export type DecisionValue = 'accepted' | 'deferred' | 'rejected';

export type DecisionInput =
  | { decision: 'accepted'; reason: string; cycleId: number }
  | { decision: 'deferred' | 'rejected'; reason: string };

export interface Decision {
  id: number;
  requestId: number;
  decidedBy: number;
  decidedByName: string;
  cycleId: number | null;
  decision: DecisionValue;
  reason: string;
  createdAt: string;
}

/** Détails de l'erreur 409 CAPACITY_EXCEEDED : demandes acceptées dont le report libérerait assez de place. */
export interface CapacityDetails {
  used: number;
  capacity: number;
  requested: number;
  suggestions: { id: number; title: string; effortDays: number | null; score: number | null }[];
}
