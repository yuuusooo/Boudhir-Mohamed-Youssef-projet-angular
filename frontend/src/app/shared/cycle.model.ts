import { FeatureRequest } from './request.model';

export interface CycleInput {
  name: string;
  startDate: string;
  endDate: string;
  capacityDays: number;
}

export interface Cycle extends CycleInput {
  id: number;
  createdAt: string;
}

export interface CycleCapacity {
  cycleId: number;
  capacityDays: number;
  usedDays: number;
  remainingDays: number;
}

export interface CycleSummary {
  cycle: Cycle;
  usedDays: number;
  remainingDays: number;
  accepted: FeatureRequest[];
  queue: FeatureRequest[];
}
