import { AppError } from "../errors/AppError";
import * as cycleRepository from "../repositories/cycleRepository";
import type { CycleFields, CycleRow } from "../repositories/cycleRepository";
import type { PageQuery } from "../validators/common";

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
  await get(id);
  await cycleRepository.update(id, input);
  return get(id);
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
