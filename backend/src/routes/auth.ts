import { Router } from "express";
import * as authController from "../controllers/authController";
import { authenticate } from "../middlewares/authenticate";
import { validate } from "../middlewares/validate";
import { loginSchema, registerSchema } from "../validators/auth";

export const authRouter = Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags: [Authentification]
 *     summary: Créer un compte
 *     description: "Inscription ouverte avec choix du rôle. Renvoie un jeton et le compte créé."
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/RegisterInput" }
 *     responses:
 *       201:
 *         description: "Compte créé"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/AuthResponse" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       409:
 *         description: "E-mail déjà utilisé (EMAIL_TAKEN)"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
authRouter.post("/register", validate(registerSchema), authController.register);
/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Authentification]
 *     summary: Se connecter
 *     description: "Vérifie les identifiants et renvoie un jeton JWT."
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/LoginInput" }
 *     responses:
 *       200:
 *         description: "Connexion réussie"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/AuthResponse" }
 *       400: { $ref: "#/components/responses/BadRequest" }
 *       401:
 *         description: "E-mail ou mot de passe incorrect (INVALID_CREDENTIALS)"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
authRouter.post("/login", validate(loginSchema), authController.login);
/**
 * @openapi
 * /api/auth/me:
 *   get:
 *     tags: [Authentification]
 *     summary: Compte connecté
 *     description: "Renvoie le compte associé au jeton."
 *     responses:
 *       200:
 *         description: "Compte courant"
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/User" }
 *       401: { $ref: "#/components/responses/Unauthorized" }
 */
authRouter.get("/me", authenticate, authController.me);
