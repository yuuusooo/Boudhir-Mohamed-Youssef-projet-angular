import type { RequestHandler } from "express";
import { AppError } from "../errors/AppError";
import { verifyToken, type AuthPayload } from "../services/authService";

declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

export const authenticate: RequestHandler = (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    throw new AppError(401, "UNAUTHORIZED", "Authentification requise");
  }
  try {
    req.user = verifyToken(header.slice(7));
  } catch {
    throw new AppError(401, "INVALID_TOKEN", "Jeton invalide ou expiré");
  }
  next();
};
