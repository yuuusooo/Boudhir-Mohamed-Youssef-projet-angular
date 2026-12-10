import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../config/db";
import type { Db } from "../config/transaction";

export type RequestStatus = "submitted" | "estimated" | "accepted" | "deferred" | "rejected";

export interface RequestRow extends RowDataPacket {
  id: number;
  requester_id: number;
  cycle_id: number | null;
  title: string;
  problem: string;
  goal: string;
  expected_value: string | null;
  reach: number;
  impact: number;
  desired_deadline: string | null;
  deadline_reason: string | null;
  effort_days: number | null;
  confidence: number | null;
  score: number | null;
  status: RequestStatus;
  created_at: Date;
  updated_at: Date;
}

export interface RequestFields {
  title: string;
  problem: string;
  goal: string;
  expectedValue: string | null;
  reach: number;
  impact: number;
  desiredDeadline: string | null;
  deadlineReason: string | null;
}

export interface RequestFilters {
  requesterId?: number;
  status?: RequestStatus;
  cycleId?: number;
}

// Dates en AAAA-MM-JJ et DECIMAL en nombre, pour éviter les conversions de fuseau et les chaînes.
const COLUMNS = `id, requester_id, cycle_id, title, problem, goal, expected_value, reach,
  CAST(impact AS DOUBLE) AS impact,
  DATE_FORMAT(desired_deadline, '%Y-%m-%d') AS desired_deadline,
  deadline_reason,
  CAST(effort_days AS DOUBLE) AS effort_days,
  confidence,
  CAST(score AS DOUBLE) AS score,
  status, created_at, updated_at`;

function where(f: RequestFilters) {
  const conditions: string[] = [];
  const params: (number | string)[] = [];
  if (f.requesterId !== undefined) {
    conditions.push("requester_id = ?");
    params.push(f.requesterId);
  }
  if (f.status !== undefined) {
    conditions.push("status = ?");
    params.push(f.status);
  }
  if (f.cycleId !== undefined) {
    conditions.push("cycle_id = ?");
    params.push(f.cycleId);
  }
  return { sql: conditions.length ? `WHERE ${conditions.join(" AND ")}` : "", params };
}

export async function findPage(f: RequestFilters, limit: number, offset: number): Promise<RequestRow[]> {
  const { sql, params } = where(f);
  // query() et non execute() : LIMIT ? OFFSET ? est refusé par les requêtes préparées de MySQL 8
  const [rows] = await pool.query<RequestRow[]>(
    `SELECT ${COLUMNS} FROM requests ${sql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`,
    [...params, limit, offset],
  );
  return rows;
}

export async function count(f: RequestFilters): Promise<number> {
  const { sql, params } = where(f);
  const [rows] = await pool.execute<RowDataPacket[]>(`SELECT COUNT(*) AS total FROM requests ${sql}`, params);
  return rows[0].total;
}

export async function findById(id: number): Promise<RequestRow | null> {
  const [rows] = await pool.execute<RequestRow[]>(`SELECT ${COLUMNS} FROM requests WHERE id = ?`, [id]);
  return rows[0] ?? null;
}

export async function create(requesterId: number, f: RequestFields): Promise<number> {
  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO requests (requester_id, title, problem, goal, expected_value, reach, impact, desired_deadline, deadline_reason)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [requesterId, f.title, f.problem, f.goal, f.expectedValue, f.reach, f.impact, f.desiredDeadline, f.deadlineReason],
  );
  return result.insertId;
}

export async function update(id: number, f: RequestFields): Promise<void> {
  await pool.execute(
    `UPDATE requests SET title = ?, problem = ?, goal = ?, expected_value = ?, reach = ?, impact = ?,
       desired_deadline = ?, deadline_reason = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [f.title, f.problem, f.goal, f.expectedValue, f.reach, f.impact, f.desiredDeadline, f.deadlineReason, id],
  );
}

export async function saveEstimate(id: number, effortDays: number, confidence: number, score: number): Promise<void> {
  await pool.execute(
    `UPDATE requests SET effort_days = ?, confidence = ?, score = ?, status = 'estimated', updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [effortDays, confidence, score, id],
  );
}

export async function findByIdForUpdate(id: number, db: Db): Promise<RequestRow | null> {
  const [rows] = await db.execute<RequestRow[]>(`SELECT ${COLUMNS} FROM requests WHERE id = ? FOR UPDATE`, [id]);
  return rows[0] ?? null;
}

export async function findAccepted(cycleId: number, db: Db = pool): Promise<RequestRow[]> {
  const [rows] = await db.execute<RequestRow[]>(
    `SELECT ${COLUMNS} FROM requests WHERE cycle_id = ? AND status = 'accepted' ORDER BY score DESC, id`,
    [cycleId],
  );
  return rows;
}

// File d'attente : demandes estimées ou reportées, de la plus prioritaire à la moins prioritaire
export async function findQueue(db: Db = pool): Promise<RequestRow[]> {
  const [rows] = await db.execute<RequestRow[]>(
    `SELECT ${COLUMNS} FROM requests WHERE status IN ('estimated', 'deferred') ORDER BY score DESC, id`,
  );
  return rows;
}

export async function setStatus(id: number, status: RequestStatus, cycleId: number | null, db: Db): Promise<void> {
  await db.execute("UPDATE requests SET status = ?, cycle_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?", [
    status,
    cycleId,
    id,
  ]);
}

export async function remove(id: number): Promise<void> {
  await pool.execute("DELETE FROM requests WHERE id = ?", [id]);
}
