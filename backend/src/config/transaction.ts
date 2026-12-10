import type { PoolConnection, Pool } from "mysql2/promise";
import { pool } from "./db";

// Pool ou connexion de transaction : les repositories acceptent les deux
export type Db = Pick<Pool, "execute">;

export async function withTransaction<T>(work: (conn: PoolConnection) => Promise<T>): Promise<T> {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const result = await work(conn);
    await conn.commit();
    return result;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}
