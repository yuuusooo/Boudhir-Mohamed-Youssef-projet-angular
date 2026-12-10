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

requestRouter.get("/", validateQuery(requestListQuerySchema), requestController.list);
requestRouter.get("/:id", requestController.get);
requestRouter.post("/", authorizeRole("stakeholder"), validate(requestSchema), requestController.create);
requestRouter.put("/:id", authorizeRole("stakeholder"), validate(requestSchema), requestController.update);
requestRouter.patch("/:id/estimate", authorizeRole("lead"), validate(estimateSchema), requestController.estimate);
requestRouter.delete("/:id", authorizeRole("stakeholder"), requestController.remove);
requestRouter.get("/:id/decisions", decisionController.list);
requestRouter.post("/:id/decisions", authorizeRole("lead"), validate(decisionSchema), decisionController.create);
