import type { ErrorRequestHandler } from "express";
import { AppError } from "../errors/AppError";

function send(res: Parameters<ErrorRequestHandler>[2], status: number, code: string, message: string, details: unknown = null) {
  res.status(status).json({ error: { status, code, message, details } });
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    send(res, err.status, err.code, err.message, err.details);
  } else if (err.type === "entity.parse.failed") {
    send(res, 400, "INVALID_JSON", "Corps de requête JSON invalide");
  } else {
    console.error(err);
    send(res, 500, "INTERNAL_ERROR", "Erreur interne du serveur");
  }
};