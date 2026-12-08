import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "../config/db";

export type Role = "stakeholder" | "lead";

export interface UserRow extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: Role;
  created_at: Date;
}

export async function findByEmail(email: string): Promise<UserRow | null> {
  const [rows] = await pool.execute<UserRow[]>("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0] ?? null;
}

export async function findById(id: number): Promise<UserRow | null> {
  const [rows] = await pool.execute<UserRow[]>("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0] ?? null;
}

export async function create(name: string, email: string, passwordHash: string, role: Role): Promise<number> {
  const [result] = await pool.execute<ResultSetHeader>(
    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
    [name, email, passwordHash, role],
  );
  return result.insertId;
}
