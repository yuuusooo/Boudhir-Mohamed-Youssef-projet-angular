import type { RequestParamHandler } from "express";
import { AppError } from "../errors/AppError";

export const validateIdParam: RequestParamHandler = (_req, _res, next, id) => {
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id))) {
    throw new AppError(400, "VALIDATION_ERROR", "Identifiant invalide");
  }
  next();
};
