import { z } from "zod";

const email = z.string().trim().toLowerCase().email("E-mail invalide");

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Nom : 2 à 100 caractères").max(100, "Nom : 2 à 100 caractères"),
  email,
  password: z.string().min(8, "Mot de passe : 8 caractères minimum").max(72, "Mot de passe : 72 caractères maximum"),
  role: z.enum(["stakeholder", "lead"], { error: "Rôle invalide (stakeholder ou lead)" }),});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Mot de passe requis"),
});
