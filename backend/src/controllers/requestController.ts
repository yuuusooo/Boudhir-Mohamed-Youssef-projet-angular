import type { Request, Response } from "express";
import * as requestService from "../services/requestService";

export async function list(req: Request, res: Response) {
  res.json(await requestService.list(req.user!, res.locals.query));
}

export async function get(req: Request, res: Response) {
  res.json(await requestService.get(Number(req.params.id), req.user!));
}

export async function create(req: Request, res: Response) {
  res.status(201).json(await requestService.create(req.user!, req.body));
}

export async function update(req: Request, res: Response) {
  res.json(await requestService.update(Number(req.params.id), req.user!, req.body));
}

export async function estimate(req: Request, res: Response) {
  res.json(await requestService.estimate(Number(req.params.id), req.user!, req.body));
}

export async function remove(req: Request, res: Response) {
  await requestService.remove(Number(req.params.id), req.user!);
  res.status(204).end();
}
