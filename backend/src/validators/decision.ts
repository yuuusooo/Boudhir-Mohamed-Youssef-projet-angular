import { z } from "zod";

const reason = z.string().trim().min(10, "Raison : 10 caractères minimum");

export const decisionSchema = z.discriminatedUnion(
  "decision",
  [
    z.object({
      decision: z.literal("accepted"),
      reason,
      cycleId: z
        .number("Cycle obligatoire pour accepter une demande")
        .int("Cycle : entier")
        .min(1, "Cycle : identifiant invalide"),
    }),
    z.object({ decision: z.enum(["deferred", "rejected"]), reason }),
  ],
  { error: "Décision invalide (accepted, deferred ou rejected)" },
);

export type DecisionInput = z.infer<typeof decisionSchema>;
