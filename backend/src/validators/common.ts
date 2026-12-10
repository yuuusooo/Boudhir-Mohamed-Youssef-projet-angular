import { z } from "zod";

export const dateString = z.iso.date("Date invalide (format AAAA-MM-JJ)");

export const pageQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type PageQuery = z.infer<typeof pageQuerySchema>;
