import { z } from "zod";
import { dateString } from "./common";

export const cycleSchema = z
  .object({
    name: z.string().trim().min(2, "Nom : 2 à 100 caractères").max(100, "Nom : 2 à 100 caractères"),
    startDate: dateString,
    endDate: dateString,
    capacityDays: z
      .number("Capacité : nombre attendu")
      .positive("Capacité : supérieure à 0")
      .max(99999.9, "Capacité : 99 999,9 jours-hommes maximum"),
  })
  .refine((c) => c.endDate >= c.startDate, {
    path: ["endDate"],
    message: "La date de fin doit être postérieure ou égale à la date de début",
  });

export type CycleInput = z.infer<typeof cycleSchema>;
