import type { Request, Response } from "express";
import * as cycleService from "../services/cycleService";

export async function list(_req: Request, res: Response) {
  res.json(await cycleService.list(res.locals.query));
}

export async function get(req: Request, res: Response) {
  res.json(await cycleService.get(Number(req.params.id)));
}

export async function summary(req: Request, res: Response) {
  res.json(await cycleService.summary(Number(req.params.id)));
}

export async function capacity(req: Request, res: Response) {
  res.json(await cycleService.capacity(Number(req.params.id)));
}

export async function create(req: Request, res: Response) {
  res.status(201).json(await cycleService.create(req.body));
}

export async function update(req: Request, res: Response) {
  res.json(await cycleService.update(Number(req.params.id), req.body));
}

export async function remove(req: Request, res: Response) {
  await cycleService.remove(Number(req.params.id));
  res.status(204).end();
}
