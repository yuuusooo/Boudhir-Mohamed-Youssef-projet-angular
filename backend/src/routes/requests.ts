import { Router } from "express";
import * as decisionController from "../controllers/decisionController";
import * as requestController from "../controllers/requestController";
import { authenticate } from "../middlewares/authenticate";
import { authorizeRole } from "../middlewares/authorizeRole";
import { validate } from "../middlewares/validate";
import { validateIdParam } from "../middlewares/validateId";
import { validateQuery } from "../middlewares/validateQuery";
import { decisionSchema } from "../validators/decision";
import { estimateSchema } from "../validators/estimate";
import { requestListQuerySchema, requestSchema } from "../validators/request";

export const requestRouter = Router();

requestRouter.use(authenticate);
requestRouter.param("id", validateIdParam);

/**
 * @openapi
 * /api/requests:
 *   get:
 *     tags: [Demandes]
 *     summary: Lister les demandes
 *     description: "Liste paginée, de la plus récente à la plus ancienne. Un stakeholder ne voit que ses demandes."
 *     parameters:
 *       - $ref: "#/components/parameters/Page"
 *       - $ref: "#/components/parameters/Limit"
 *       - name: status
 *         in: query
 *         schema: { type: string, enum: [submitted, estimated, accepted, deferred, rejected] }
 *       - name: cycleId
 *         in: query
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200:
 *         description: "Page de demandes"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/RequestPage" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 */
requestRouter.get("/", validateQuery(requestListQuerySchema), requestController.list);
/**
 * @openapi
 * /api/requests/{id}:
 *   get:
 *     tags: [Demandes]
 *     summary: Consulter une demande
 *     description: "Le lead consulte toutes les demandes, un stakeholder seulement les siennes."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     responses:
 *       200:
 *         description: "Demande"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Request" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 *       404: { $ref: "#/components/responses/NotFound" }
 */
requestRouter.get("/:id", requestController.get);
/**
 * @openapi
 * /api/requests:
 *   post:
 *     tags: [Demandes]
 *     summary: Soumettre une demande
 *     description: "Réservé au stakeholder. La demande est créée au statut submitted."
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/RequestInput" }
 *     responses:
 *       201:
 *         description: "Demande créée"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Request" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 */
requestRouter.post("/", authorizeRole("stakeholder"), validate(requestSchema), requestController.create);
/**
 * @openapi
 * /api/requests/{id}:
 *   put:
 *     tags: [Demandes]
 *     summary: Modifier une demande
 *     description: "Réservé au demandeur, tant que la demande est au statut submitted. Remplace tous les champs."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/RequestInput" }
 *     responses:
 *       200:
 *         description: "Demande modifiée"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Request" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       409:
 *         description: "Demande verrouillée (REQUEST_LOCKED)"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
requestRouter.put("/:id", authorizeRole("stakeholder"), validate(requestSchema), requestController.update);
/**
 * @openapi
 * /api/requests/{id}/estimate:
 *   patch:
 *     tags: [Demandes]
 *     summary: Estimer une demande
 *     description: "Réservé au lead. Enregistre effort et confiance, calcule le score RICE et passe la demande au statut estimated."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/EstimateInput" }
 *     responses:
 *       200:
 *         description: "Demande estimée"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Request" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       409:
 *         description: "Demande acceptée ou rejetée (INVALID_STATUS)"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
requestRouter.patch("/:id/estimate", authorizeRole("lead"), validate(estimateSchema), requestController.estimate);
/**
 * @openapi
 * /api/requests/{id}:
 *   delete:
 *     tags: [Demandes]
 *     summary: Supprimer une demande
 *     description: "Réservé au demandeur, tant que la demande est au statut submitted."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     responses:
 *       204:
 *         description: "Demande supprimée"
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       409:
 *         description: "Demande verrouillée (REQUEST_LOCKED)"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
requestRouter.delete("/:id", authorizeRole("stakeholder"), requestController.remove);
/**
 * @openapi
 * /api/requests/{id}/decisions:
 *   get:
 *     tags: [Décisions]
 *     summary: Journal des décisions
 *     description: "Décisions d'une demande, par ordre chronologique, sans pagination. Un stakeholder ne consulte que ses demandes."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     responses:
 *       200:
 *         description: "Journal"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/DecisionList" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 *       404: { $ref: "#/components/responses/NotFound" }
 */
requestRouter.get("/:id/decisions", decisionController.list);
/**
 * @openapi
 * /api/requests/{id}/decisions:
 *   post:
 *     tags: [Décisions]
 *     summary: Décider d'une demande
 *     description: "Réservé au lead. Accepter exige une estimation et un cycle avec assez de capacité restante. Transitions : submitted vers deferred ou rejected ; estimated vers accepted, deferred ou rejected ; accepted vers deferred ; deferred vers accepted ou rejected."
 *     parameters:
 *       - $ref: "#/components/parameters/Id"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/DecisionInput" }
 *     responses:
 *       201:
 *         description: "Décision consignée"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Decision" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 *       403: { $ref: "#/components/responses/Forbidden" }
 *       404: { $ref: "#/components/responses/NotFound" }
 *       409:
 *         description: "Transition impossible (INVALID_TRANSITION), demande non estimée (NOT_ESTIMATED) ou capacité dépassée (CAPACITY_EXCEEDED)"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
requestRouter.post("/:id/decisions", authorizeRole("lead"), validate(decisionSchema), decisionController.create);
