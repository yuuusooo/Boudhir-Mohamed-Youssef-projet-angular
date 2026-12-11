import { Router } from "express";
import * as cycleController from "../controllers/cycleController";
import { authenticate } from "../middlewares/authenticate";
import { authorizeRole } from "../middlewares/authorizeRole";
import { validate } from "../middlewares/validate";
import { validateIdParam } from "../middlewares/validateId";
import { validateQuery } from "../middlewares/validateQuery";
import { pageQuerySchema } from "../validators/common";
import { cycleSchema } from "../validators/cycle";

export const cycleRouter = Router();

cycleRouter.use(authenticate);
cycleRouter.param("id", validateIdParam);

/**
 * @openapi
 * /api/cycles:
 *   get:
 *     tags: [Cycles]
 *     summary: Lister les cycles
 *     description: "Liste paginée, du cycle le plus récent au plus ancien. Tout utilisateur connecté."
 *     parameters:
 *       - $ref: "#/components/parameters/Page"
 *       - $ref: "#/components/parameters/Limit"
 *     responses:
 *       200:
 *         description: "Page de cycles"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/CyclePage" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 */
cycleRouter.get("/", validateQuery(pageQuerySchema), cycleController.list);
/**
 * @openapi
 * /api/cycles/{id}:
 *   get:
 *     tags: [Cycles]
 *     summary: Consulter un cycle
 *     description: "Détail d'un cycle. Tout utilisateur connecté."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     responses:
 *       200:
 *         description: "Cycle"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Cycle" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       404: { $ref: "#/components/responses/NotFound" }
 */
cycleRouter.get("/:id", cycleController.get);
/**
 * @openapi
 * /api/cycles/{id}/summary:
 *   get:
 *     tags: [Cycles]
 *     summary: Résumé de capacité
 *     description: "Réservé au lead. Capacité utilisée et restante, demandes acceptées du cycle et file d'attente (toutes les demandes estimées ou reportées, par score décroissant)."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     responses:
 *       200:
 *         description: "Résumé du cycle"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/CycleSummary" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 *       404: { $ref: "#/components/responses/NotFound" }
 */
cycleRouter.get("/:id/summary", authorizeRole("lead"), cycleController.summary);
/**
 * @openapi
 * /api/cycles/{id}/capacity:
 *   get:
 *     tags: [Cycles]
 *     summary: Capacité d'un cycle
 *     description: "Tout utilisateur connecté. Capacité totale, utilisée (demandes acceptées uniquement) et restante, sans le détail des demandes (contrairement à /summary, réservé au lead)."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     responses:
 *       200:
 *         description: "Capacité du cycle, en jours-hommes"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required: [cycleId, capacityDays, usedDays, remainingDays]
 *               properties:
 *                 cycleId: { type: integer }
 *                 capacityDays: { type: number }
 *                 usedDays: { type: number }
 *                 remainingDays: { type: number }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       404: { $ref: "#/components/responses/NotFound" }
 */
cycleRouter.get("/:id/capacity", cycleController.capacity);
/**
 * @openapi
 * /api/cycles:
 *   post:
 *     tags: [Cycles]
 *     summary: Créer un cycle
 *     description: "Réservé au lead."
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/CycleInput" }
 *     responses:
 *       201:
 *         description: "Cycle créé"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Cycle" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 */
cycleRouter.post("/", authorizeRole("lead"), validate(cycleSchema), cycleController.create);
/**
 * @openapi
 * /api/cycles/{id}:
 *   put:
 *     tags: [Cycles]
 *     summary: Modifier un cycle
 *     description: "Réservé au lead. Remplace tous les champs. La capacité ne peut pas passer sous les jours déjà acceptés."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/CycleInput" }
 *     responses:
 *       200:
 *         description: "Cycle modifié"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Cycle" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       409:
 *         description: "Capacité inférieure aux jours acceptés (CAPACITY_BELOW_USED)"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
cycleRouter.put("/:id", authorizeRole("lead"), validate(cycleSchema), cycleController.update);
/**
 * @openapi
 * /api/cycles/{id}:
 *   delete:
 *     tags: [Cycles]
 *     summary: Supprimer un cycle
 *     description: "Réservé au lead. Impossible si le cycle contient des demandes acceptées."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     responses:
 *       204:
 *         description: "Cycle supprimé"
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       409:
 *         description: "Cycle contenant des demandes acceptées (CYCLE_NOT_EMPTY)"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
cycleRouter.delete("/:id", authorizeRole("lead"), cycleController.remove);
