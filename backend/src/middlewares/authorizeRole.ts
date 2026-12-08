import type { RequestHandler } from "express";
import { AppError } from "../errors/AppError";
import type { Role } from "../repositories/userRepository";

export function authorizeRole(...roles: Role[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.user) {
      throw new AppError(401, "UNAUTHORIZED", "Authentification requise");
    }
    if (!roles.includes(req.user.role)) {
      throw new AppError(403, "FORBIDDEN", "Accès refusé pour ce rôle");
    }
    next();
  };
}