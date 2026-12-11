import { withTransaction } from "../config/transaction";
import { AppError } from "../errors/AppError";
import * as cycleRepository from "../repositories/cycleRepository";
import type { CycleFields, CycleRow } from "../repositories/cycleRepository";
import * as requestRepository from "../repositories/requestRepository";
import type { PageQuery } from "../validators/common";
import { fromTenths, tenths, usedTenths } from "./capacityService";
import { toRequest } from "./requestService";

function toCycle(row: CycleRow) {
  return {
    id: row.id,
    name: row.name,
    startDate: row.start_date,
    endDate: row.end_date,
    capacityDays: row.capacity_days,
    createdAt: row.created_at,
  };
}

const notFound = () => new AppError(404, "NOT_FOUND", "Cycle introuvable");

export async function list({ page, limit }: PageQuery) {
  const [rows, total] = await Promise.all([
    cycleRepository.findPage(limit, (page - 1) * limit),
    cycleRepository.count(),
  ]);
  return { data: rows.map(toCycle), page, limit, total };
}

export async function get(id: number) {
  const row = await cycleRepository.findById(id);
  if (!row) throw notFound();
  return toCycle(row);
}

export async function create(input: CycleFields) {
  return get(await cycleRepository.create(input));
}

export async function update(id: number, input: CycleFields) {
  await withTransaction(async (conn) => {
    if (!(await cycleRepository.lockById(id, conn))) throw notFound();
    // Une capacité ne peut pas passer sous le total déjà accepté dans le cycle
    const used = usedTenths(await requestRepository.findAccepted(id, conn));
    if (tenths(input.capacityDays) < used) {
      throw new AppError(409, "CAPACITY_BELOW_USED", "La capacité ne peut pas être inférieure aux jours déjà acceptés", {
        used: fromTenths(used),
        capacity: input.capacityDays,
      });
    }
    await cycleRepository.update(id, input, conn);
  });
  return get(id);
}

export async function summary(id: number) {
  const cycle = await get(id);
  const [accepted, queue] = await Promise.all([requestRepository.findAccepted(id), requestRepository.findQueue()]);
  const used = usedTenths(accepted);
  return {
    cycle,
    usedDays: fromTenths(used),
    remainingDays: fromTenths(tenths(cycle.capacityDays) - used),
    accepted: accepted.map(toRequest),
    queue: queue.map(toRequest),
  };
}

// Même calcul que summary (demandes acceptées uniquement), sans le détail des demandes : ouvert aux deux rôles
export async function capacity(id: number) {
  const cycle = await get(id);
  const used = usedTenths(await requestRepository.findAccepted(id));
  return {
    cycleId: cycle.id,
    capacityDays: cycle.capacityDays,
    usedDays: fromTenths(used),
    remainingDays: fromTenths(tenths(cycle.capacityDays) - used),
  };
}

export async function remove(id: number) {
  let deleted: boolean;
  try {
    deleted = await cycleRepository.remove(id);
  } catch (err) {
    // clé étrangère requests.cycle_id (RESTRICT) : seules les demandes acceptées y sont rattachées
    if ((err as { code?: string }).code === "ER_ROW_IS_REFERENCED_2") {
      throw new AppError(409, "CYCLE_NOT_EMPTY", "Ce cycle contient des demandes acceptées");
    }
    throw err;
  }
  if (!deleted) throw notFound();
}
