import { Router } from "express";
import { pool } from "../config/db";

export const healthRouter = Router();

/**
 * @openapi
 * /api/health:
 *   get:
 *     tags: [Santé]
 *     summary: État de l'API
 *     description: "Vérifie que l'API répond et que la base est joignable."
 *     security: []
 *     responses:
 *       200:
 *         description: "API et base disponibles"
 *       500:
 *         description: "Base injoignable (INTERNAL_ERROR)"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
healthRouter.get("/health", async (_req, res) => {
  await pool.query("SELECT 1");
  res.json({ status: "ok" });
});