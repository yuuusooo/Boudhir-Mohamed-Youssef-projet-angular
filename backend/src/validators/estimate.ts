import { z } from "zod";

const CONFIDENCES = [50, 80, 100];

export const estimateSchema = z.object({
  effortDays: z
    .number("Effort : nombre attendu")
    .positive("Effort : supérieur à 0")
    .max(9999.9, "Effort : 9 999,9 jours-hommes maximum")
    .refine((v) => Math.abs(v * 10 - Math.round(v * 10)) < 1e-9, "Effort : une décimale maximum"),
  confidence: z
    .number("Confiance : nombre attendu")
    .refine((v) => CONFIDENCES.includes(v), "Confiance : 50, 80 ou 100"),
});

export type EstimateInput = z.infer<typeof estimateSchema>;
