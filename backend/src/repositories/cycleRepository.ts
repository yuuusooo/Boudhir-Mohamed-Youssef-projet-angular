import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../config/db";
import type { Db } from "../config/transaction";

export interface CycleRow extends RowDataPacket {
  id: number;
  name: string;
  start_date: string;
  end_date: string;
  capacity_days: number;
  created_at: Date;
}

export interface CycleFields {
  name: string;
  startDate: string;
  endDate: string;
  capacityDays: number;
}

// Dates en AAAA-MM-JJ et DECIMAL en nombre, pour éviter les conversions de fuseau et les chaînes.
const COLUMNS = `id, name,
  DATE_FORMAT(start_date, '%Y-%m-%d') AS start_date,
  DATE_FORMAT(end_date, '%Y-%m-%d') AS end_date,
  CAST(capacity_days AS DOUBLE) AS capacity_days,
  created_at`;

export async function findPage(limit: number, offset: number): Promise<CycleRow[]> {
  // query() et non execute() : LIMIT ? OFFSET ? est refusé par les requêtes préparées de MySQL 8
  const [rows] = await pool.query<CycleRow[]>(
    `SELECT ${COLUMNS} FROM cycles ORDER BY start_date DESC, id DESC LIMIT ? OFFSET ?`,
    [limit, offset],
  );
  return rows;
}

export async function count(): Promise<number> {
  const [rows] = await pool.execute<RowDataPacket[]>("SELECT COUNT(*) AS total FROM cycles");
  return rows[0].total;
}

export async function findById(id: number): Promise<CycleRow | null> {
  const [rows] = await pool.execute<CycleRow[]>(`SELECT ${COLUMNS} FROM cycles WHERE id = ?`, [id]);
  return rows[0] ?? null;
}

export async function create(f: CycleFields): Promise<number> {
  const [result] = await pool.execute<ResultSetHeader>(
    "INSERT INTO cycles (name, start_date, end_date, capacity_days) VALUES (?, ?, ?, ?)",
    [f.name, f.startDate, f.endDate, f.capacityDays],
  );
  return result.insertId;
}

export async function lockById(id: number, db: Db): Promise<CycleRow | null> {
  const [rows] = await db.execute<CycleRow[]>(`SELECT ${COLUMNS} FROM cycles WHERE id = ? FOR UPDATE`, [id]);
  return rows[0] ?? null;
}

export async function update(id: number, f: CycleFields, db: Db = pool): Promise<void> {
  await db.execute(
    "UPDATE cycles SET name = ?, start_date = ?, end_date = ?, capacity_days = ? WHERE id = ?",
    [f.name, f.startDate, f.endDate, f.capacityDays, id],
  );
}

export async function remove(id: number): Promise<boolean> {
  const [result] = await pool.execute<ResultSetHeader>("DELETE FROM cycles WHERE id = ?", [id]);
  return result.affectedRows > 0;
}
