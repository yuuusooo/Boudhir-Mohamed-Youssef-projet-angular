import { withTransaction } from "../config/transaction";
import { AppError } from "../errors/AppError";
import * as cycleRepository from "../repositories/cycleRepository";
import * as decisionRepository from "../repositories/decisionRepository";
import type { DecisionRow, DecisionValue } from "../repositories/decisionRepository";
import * as requestRepository from "../repositories/requestRepository";
import type { RequestStatus } from "../repositories/requestRepository";
import type { DecisionInput } from "../validators/decision";
import type { AuthPayload } from "./authService";
import { fromTenths, suggestReports, tenths, usedTenths } from "./capacityService";
import * as requestService from "./requestService";

// Décisions possibles selon le statut courant (cycle de vie du context.md, §7)
const ALLOWED: Record<RequestStatus, DecisionValue[]> = {
  submitted: ["deferred", "rejected"],
  estimated: ["accepted", "deferred", "rejected"],
  accepted: ["deferred"],
  deferred: ["accepted", "rejected"],
  rejected: [],
};

function toDecision(row: DecisionRow) {
  return {
    id: row.id,
    requestId: row.request_id,
    decidedBy: row.decided_by,
    decidedByName: row.decided_by_name,
    cycleId: row.cycle_id,
    decision: row.decision,
    reason: row.reason,
    createdAt: row.created_at,
  };
}

export async function list(requestId: number, user: AuthPayload) {
  await requestService.get(requestId, user); // 404 si absente, 403 si ce n'est pas la demande du stakeholder
  const rows = await decisionRepository.findByRequest(requestId);
  return { data: rows.map(toDecision) };
}

export async function create(requestId: number, user: AuthPayload, input: DecisionInput) {
  const id = await withTransaction(async (conn) => {
    const request = await requestRepository.findByIdForUpdate(requestId, conn);
    if (!request) throw new AppError(404, "NOT_FOUND", "Demande introuvable");
    if (!ALLOWED[request.status].includes(input.decision)) {
      throw new AppError(
        409,
        "INVALID_TRANSITION",
        `Décision « ${input.decision} » impossible pour une demande au statut « ${request.status} »`,
      );
    }

    // Cycle consigné dans le journal : le cycle visé si acceptée, le cycle quitté si une demande acceptée est reportée
    let cycleId = request.cycle_id;
    if (input.decision === "accepted") {
      const effort = request.effort_days;
      if (effort === null) {
        throw new AppError(409, "NOT_ESTIMATED", "La demande doit être estimée avant d'être acceptée");
      }
      // Verrou sur le cycle : deux acceptations simultanées ne peuvent pas dépasser la capacité ensemble
      const cycle = await cycleRepository.lockById(input.cycleId, conn);
      if (!cycle) throw new AppError(404, "NOT_FOUND", "Cycle introuvable");
      const accepted = await requestRepository.findAccepted(cycle.id, conn);
      const used = usedTenths(accepted);
      const overflow = used + tenths(effort) - tenths(cycle.capacity_days);
      if (overflow > 0) {
        throw new AppError(409, "CAPACITY_EXCEEDED", "Capacité du cycle dépassée : reportez une demande acceptée pour libérer de la place", {
          used: fromTenths(used),
          capacity: cycle.capacity_days,
          requested: effort,
          suggestions: suggestReports(accepted, overflow),
        });
      }
      cycleId = cycle.id;
      await requestRepository.setStatus(requestId, "accepted", cycle.id, conn);
    } else {
      await requestRepository.setStatus(requestId, input.decision, null, conn);
    }

    return decisionRepository.create(requestId, user.id, cycleId, input.decision, input.reason, conn);
  });

  const row = await decisionRepository.findById(id);
  if (!row) throw new Error("Décision introuvable après création");
  return toDecision(row);
}
