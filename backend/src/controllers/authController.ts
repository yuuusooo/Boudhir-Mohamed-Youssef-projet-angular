import type { Request, Response } from "express";
import * as authService from "../services/authService";

export async function register(req: Request, res: Response) {
  res.status(201).json(await authService.register(req.body));
}

export async function login(req: Request, res: Response) {
  res.json(await authService.login(req.body));
}

export async function me(req: Request, res: Response) {
  res.json(await authService.getCurrentUser(req.user!.id));
}
