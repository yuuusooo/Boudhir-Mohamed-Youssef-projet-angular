import bcrypt from "bcryptjs";
import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../errors/AppError";
import * as userRepository from "../repositories/userRepository";
import type { Role, UserRow } from "../repositories/userRepository";

export interface PublicUser {
  id: number;
  name: string;
  email: string;
  role: Role;
  createdAt: Date;
}

export interface AuthPayload {
  id: number;
  role: Role;
}

export function toPublicUser(row: UserRow): PublicUser {
  return { id: row.id, name: row.name, email: row.email, role: row.role, createdAt: row.created_at };
}

function signToken(user: UserRow): string {
  const payload: AuthPayload = { id: user.id, role: user.role };
  return jwt.sign(payload, env.jwt.secret, {
    algorithm: "HS256",
    expiresIn: env.jwt.expiresIn as SignOptions["expiresIn"],
  });
}

export function verifyToken(token: string): AuthPayload {
  const decoded = jwt.verify(token, env.jwt.secret, { algorithms: ["HS256"] });
  if (typeof decoded === "string" || typeof decoded.id !== "number" || (decoded.role !== "stakeholder" && decoded.role !== "lead")) {
    throw new Error("Payload invalide");
  }
  return { id: decoded.id, role: decoded.role };
}

export async function register(input: { name: string; email: string; password: string; role: Role }) {
  const hash = await bcrypt.hash(input.password, 10);
  let id: number;
  try {
    id = await userRepository.create(input.name, input.email, hash, input.role);
  } catch (err) {
    if ((err as { code?: string }).code === "ER_DUP_ENTRY") {
      throw new AppError(409, "EMAIL_TAKEN", "Cet e-mail est déjà utilisé");
    }
    throw err;
  }
  const user = await userRepository.findById(id);
  if (!user) throw new Error("Utilisateur introuvable après création");
  return { token: signToken(user), user: toPublicUser(user) };
}

export async function login(input: { email: string; password: string }) {
  const user = await userRepository.findByEmail(input.email);
  const ok = user ? await bcrypt.compare(input.password, user.password_hash) : false;
  if (!user || !ok) {
    throw new AppError(401, "INVALID_CREDENTIALS", "E-mail ou mot de passe incorrect");
  }
  return { token: signToken(user), user: toPublicUser(user) };
}

export async function getCurrentUser(id: number): Promise<PublicUser> {
  const user = await userRepository.findById(id);
  if (!user) throw new AppError(401, "UNAUTHORIZED", "Utilisateur introuvable");
  return toPublicUser(user);
}
