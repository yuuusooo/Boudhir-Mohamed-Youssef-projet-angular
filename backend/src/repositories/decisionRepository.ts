import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../config/db";
import type { Db } from "../config/transaction";

export type DecisionValue = "accepted" | "deferred" | "rejected";

export interface DecisionRow extends RowDataPacket {
  id: number;
  request_id: number;
  decided_by: number;
  decided_by_name: string;
  cycle_id: number | null;
  decision: DecisionValue;
  reason: string;
  created_at: Date;
}

const SELECT = `SELECT d.id, d.request_id, d.decided_by, u.name AS decided_by_name, d.cycle_id, d.decision, d.reason, d.created_at
  FROM decisions d JOIN users u ON u.id = d.decided_by`;

export async function findByRequest(requestId: number): Promise<DecisionRow[]> {
  const [rows] = await pool.execute<DecisionRow[]>(`${SELECT} WHERE d.request_id = ? ORDER BY d.created_at, d.id`, [requestId]);
  return rows;
}

export async function findById(id: number): Promise<DecisionRow | null> {
  const [rows] = await pool.execute<DecisionRow[]>(`${SELECT} WHERE d.id = ?`, [id]);
  return rows[0] ?? null;
}

export async function create(
  requestId: number,
  decidedBy: number,
  cycleId: number | null,
  decision: DecisionValue,
  reason: string,
  db: Db,
): Promise<number> {
  const [result] = await db.execute<ResultSetHeader>(
    "INSERT INTO decisions (request_id, decided_by, cycle_id, decision, reason) VALUES (?, ?, ?, ?, ?)",
    [requestId, decidedBy, cycleId, decision, reason],
  );
  return result.insertId;
}
