import type { Request, Response } from "express";
import * as decisionService from "../services/decisionService";

export async function list(req: Request, res: Response) {
  res.json(await decisionService.list(Number(req.params.id), req.user!));
}

export async function create(req: Request, res: Response) {
  res.status(201).json(await decisionService.create(Number(req.params.id), req.user!, req.body));
}
