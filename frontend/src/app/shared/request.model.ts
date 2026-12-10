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
