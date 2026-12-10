import { AppError } from "../errors/AppError";
import * as requestRepository from "../repositories/requestRepository";
import type { RequestFields, RequestRow } from "../repositories/requestRepository";
import type { RequestInput, RequestListQuery } from "../validators/request";
import type { EstimateInput } from "../validators/estimate";
import type { AuthPayload } from "./authService";
import { computeScore } from "./scoreService";

export function toRequest(row: RequestRow) {
  return {
    id: row.id,
    requesterId: row.requester_id,
    cycleId: row.cycle_id,
    title: row.title,
    problem: row.problem,
    goal: row.goal,
    expectedValue: row.expected_value,
    reach: row.reach,
    impact: row.impact,
    desiredDeadline: row.desired_deadline,
    deadlineReason: row.deadline_reason,
    effortDays: row.effort_days,
    confidence: row.confidence,
    score: row.score,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toFields(input: RequestInput): RequestFields {
  return {
    title: input.title,
    problem: input.problem,
    goal: input.goal,
    expectedValue: input.expectedValue ?? null,
    reach: input.reach,
    impact: input.impact,
    desiredDeadline: input.desiredDeadline ?? null,
    deadlineReason: input.deadlineReason ?? null,
  };
}

// 404 si absente, 403 si un stakeholder demande la demande d'un autre
async function findAccessible(id: number, user: AuthPayload): Promise<RequestRow> {
  const row = await requestRepository.findById(id);
  if (!row) throw new AppError(404, "NOT_FOUND", "Demande introuvable");
  if (user.role === "stakeholder" && row.requester_id !== user.id) {
    throw new AppError(403, "FORBIDDEN", "Cette demande ne vous appartient pas");
  }
  return row;
}

// Modification et suppression : demandeur uniquement, tant que la demande est soumise
async function findEditable(id: number, user: AuthPayload): Promise<RequestRow> {
  const row = await findAccessible(id, user);
  if (row.status !== "submitted") {
    throw new AppError(409, "REQUEST_LOCKED", "Seule une demande soumise peut être modifiée ou supprimée");
  }
  return row;
}

export async function list(user: AuthPayload, { page, limit, status, cycleId }: RequestListQuery) {
  const filters = { status, cycleId, requesterId: user.role === "stakeholder" ? user.id : undefined };
  const [rows, total] = await Promise.all([
    requestRepository.findPage(filters, limit, (page - 1) * limit),
    requestRepository.count(filters),
  ]);
  return { data: rows.map(toRequest), page, limit, total };
}

export async function get(id: number, user: AuthPayload) {
  return toRequest(await findAccessible(id, user));
}

export async function create(user: AuthPayload, input: RequestInput) {
  const id = await requestRepository.create(user.id, toFields(input));
  return get(id, user);
}

export async function update(id: number, user: AuthPayload, input: RequestInput) {
  await findEditable(id, user);
  await requestRepository.update(id, toFields(input));
  return get(id, user);
}

// Une demande acceptée ou rejetée ne se ré-estime pas ; toute autre devient « estimée »
export async function estimate(id: number, user: AuthPayload, input: EstimateInput) {
  const row = await findAccessible(id, user);
  if (row.status === "accepted" || row.status === "rejected") {
    throw new AppError(409, "INVALID_STATUS", "Une demande acceptée ou rejetée ne peut pas être estimée");
  }
  const score = computeScore(row.reach, row.impact, input.confidence, input.effortDays);
  await requestRepository.saveEstimate(id, input.effortDays, input.confidence, score);
  return get(id, user);
}

export async function remove(id: number, user: AuthPayload) {
  await findEditable(id, user);
  await requestRepository.remove(id);
}
