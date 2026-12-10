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

cycleRouter.get("/", validateQuery(pageQuerySchema), cycleController.list);
cycleRouter.get("/:id", cycleController.get);
cycleRouter.post("/", authorizeRole("lead"), validate(cycleSchema), cycleController.create);
cycleRouter.put("/:id", authorizeRole("lead"), validate(cycleSchema), cycleController.update);
cycleRouter.delete("/:id", authorizeRole("lead"), cycleController.remove);
