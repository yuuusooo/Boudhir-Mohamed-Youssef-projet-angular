import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "../errors/AppError";

// Express 5 : req.query est en lecture seule, le résultat validé est donc placé dans res.locals.query.
export function validateQuery(schema: ZodType): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      const details = result.error.issues.map((i) => ({ field: i.path.join("."), message: i.message }));
      throw new AppError(400, "VALIDATION_ERROR", "Paramètres de requête invalides", details);
    }
    res.locals.query = result.data;
    next();
  };
}
