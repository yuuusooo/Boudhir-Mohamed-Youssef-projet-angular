import { z } from "zod";
import { dateString, pageQuerySchema } from "./common";

export const REQUEST_STATUSES = ["submitted", "estimated", "accepted", "deferred", "rejected"] as const;
const IMPACTS = [0.25, 0.5, 1, 2, 3];

export const requestSchema = z
  .object({
    title: z.string().trim().min(3, "Titre : 3 à 150 caractères").max(150, "Titre : 3 à 150 caractères"),
    problem: z.string().trim().min(10, "Problème : 10 caractères minimum"),
    goal: z.string().trim().min(10, "Objectif : 10 caractères minimum"),
    expectedValue: z.string().trim().min(1, "Valeur attendue : texte non vide ou omis").nullish(),
    reach: z.number("Portée : nombre attendu").int("Portée : entier").min(1, "Portée : 1 minimum"),
    impact: z
      .number("Impact : nombre attendu")
      .refine((v) => IMPACTS.includes(v), "Impact : 0,25, 0,5, 1, 2 ou 3"),
    desiredDeadline: dateString.nullish(),
    deadlineReason: z.string().trim().min(10, "Justification de l'échéance : 10 caractères minimum").nullish(),
  })
  .refine((r) => !r.desiredDeadline || r.deadlineReason, {
    path: ["deadlineReason"],
    message: "Justification de l'échéance obligatoire quand une échéance est saisie",
  });

export type RequestInput = z.infer<typeof requestSchema>;

export const requestListQuerySchema = pageQuerySchema.extend({
  status: z.enum(REQUEST_STATUSES, { error: "Statut invalide" }).optional(),
  cycleId: z.coerce.number().int().min(1).optional(),
});

export type RequestListQuery = z.infer<typeof requestListQuerySchema>;
