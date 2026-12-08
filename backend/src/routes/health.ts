import { Router } from "express";
import { pool } from "../config/db";

export const healthRouter = Router();

healthRouter.get("/health", async (_req, res) => {
  await pool.query("SELECT 1");
  res.json({ status: "ok" });
});