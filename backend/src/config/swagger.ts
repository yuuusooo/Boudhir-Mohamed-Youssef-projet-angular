import path from "node:path";
import swaggerJsdoc from "swagger-jsdoc";

const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
const json = (schema: object) => ({ "application/json": { schema } });
const error = (description: string) => ({ description, content: json(ref("Error")) });

const text = (example: string) => ({ type: "string", example });
const integer = (example: number) => ({ type: "integer", example });
const number = (example: number) => ({ type: "number", example });
const date = (example: string) => ({ type: "string", format: "date", example });
const dateTime = { type: "string", format: "date-time" };
const nullable = (schema: object) => ({ ...schema, nullable: true });
const list = (name: string) => ({ type: "array", items: ref(name) });

// Toutes les propriétés d'une réponse sont toujours présentes (éventuellement à null)
const object = (properties: Record<string, object>) => ({
  type: "object",
  required: Object.keys(properties),
  properties,
});
const page = (name: string) =>
  object({ data: list(name), page: integer(1), limit: integer(20), total: integer(1) });

const role = { type: "string", enum: ["stakeholder", "lead"] };
const status = { type: "string", enum: ["submitted", "estimated", "accepted", "deferred", "rejected"] };
const impact = { type: "number", enum: [0.25, 0.5, 1, 2, 3], example: 2 };
const confidence = { type: "integer", enum: [50, 80, 100], example: 80 };
const decision = { type: "string", enum: ["accepted", "deferred", "rejected"] };

const reason = { type: "string", minLength: 10, example: "Prioritaire pour l'équipe commerciale" };

const schemas = {
  Error: object({
    error: object({
      status: integer(400),
      code: text("VALIDATION_ERROR"),
      message: text("Données invalides"),
      details: {
        nullable: true,
        description:
          "VALIDATION_ERROR : liste de { field, message }. CAPACITY_EXCEEDED : { used, capacity, requested, suggestions }. " +
          "CAPACITY_BELOW_USED : { used, capacity }. Sinon null.",
      },
    }),
  }),
  RegisterInput: {
    type: "object",
    required: ["name", "email", "password", "role"],
    properties: {
      name: { type: "string", minLength: 2, maxLength: 100, example: "Amira Ben Salah" },
      email: { type: "string", format: "email", example: "amira@example.com" },
      password: { type: "string", minLength: 8, maxLength: 72, example: "motdepasse123" },
      role: { ...role, example: "stakeholder" },
    },
  },
  LoginInput: {
    type: "object",
    required: ["email", "password"],
    properties: {
      email: { type: "string", format: "email", example: "amira@example.com" },
      password: text("motdepasse123"),
    },
  },
  User: object({
    id: integer(1),
    name: text("Amira Ben Salah"),
    email: text("amira@example.com"),
    role,
    createdAt: dateTime,
  }),
  AuthResponse: object({ token: text("eyJhbGciOiJIUzI1NiIs..."), user: ref("User") }),
  CycleInput: {
    type: "object",
    required: ["name", "startDate", "endDate", "capacityDays"],
    properties: {
      name: { type: "string", minLength: 2, maxLength: 100, example: "Cycle de janvier" },
      startDate: date("2027-01-04"),
      endDate: { ...date("2027-02-12"), description: "Postérieure ou égale à startDate" },
      capacityDays: { type: "number", maximum: 99999.9, example: 30, description: "Jours-hommes, supérieur à 0" },
    },
  },
  Cycle: object({
    id: integer(1),
    name: text("Cycle de janvier"),
    startDate: date("2027-01-04"),
    endDate: date("2027-02-12"),
    capacityDays: number(30),
    createdAt: dateTime,
  }),
  CyclePage: page("Cycle"),
  CycleSummary: object({
    cycle: ref("Cycle"),
    usedDays: number(8),
    remainingDays: number(22),
    accepted: list("Request"),
    queue: list("Request"),
  }),
  RequestInput: {
    type: "object",
    required: ["title", "problem", "goal", "reach", "impact"],
    properties: {
      title: { type: "string", minLength: 3, maxLength: 150, example: "Export CSV des ventes" },
      problem: { type: "string", minLength: 10, example: "Les ventes sont recopiées à la main chaque semaine." },
      goal: { type: "string", minLength: 10, example: "Obtenir le fichier des ventes en un clic." },
      expectedValue: nullable({ type: "string", minLength: 1, example: "Deux heures gagnées par semaine" }),
      reach: { type: "integer", minimum: 1, example: 40, description: "Portée : nombre de personnes touchées" },
      impact,
      desiredDeadline: nullable(date("2027-02-01")),
      deadlineReason: nullable({
        type: "string",
        minLength: 10,
        example: "Clôture trimestrielle début février",
        description: "Obligatoire si desiredDeadline est renseignée",
      }),
    },
  },
  Request: object({
    id: integer(1),
    requesterId: integer(1),
    cycleId: nullable({ ...integer(1), description: "Renseigné uniquement pour une demande acceptée" }),
    title: text("Export CSV des ventes"),
    problem: text("Les ventes sont recopiées à la main chaque semaine."),
    goal: text("Obtenir le fichier des ventes en un clic."),
    expectedValue: nullable(text("Deux heures gagnées par semaine")),
    reach: integer(40),
    impact,
    desiredDeadline: nullable(date("2027-02-01")),
    deadlineReason: nullable(text("Clôture trimestrielle début février")),
    effortDays: nullable(number(8)),
    confidence: nullable(confidence),
    score: nullable({ ...number(8), description: "RICE : portée × impact × (confiance / 100) / effort" }),
    status,
    createdAt: dateTime,
    updatedAt: dateTime,
  }),
  RequestPage: page("Request"),
  EstimateInput: {
    type: "object",
    required: ["effortDays", "confidence"],
    properties: {
      effortDays: { type: "number", maximum: 9999.9, example: 8, description: "Jours-hommes, supérieur à 0, une décimale maximum" },
      confidence,
    },
  },
  DecisionInput: {
    oneOf: [
      {
        title: "Acceptation",
        type: "object",
        required: ["decision", "reason", "cycleId"],
        properties: { decision: { type: "string", enum: ["accepted"] }, reason, cycleId: { type: "integer", minimum: 1, example: 1 } },
      },
      {
        title: "Report ou rejet",
        type: "object",
        required: ["decision", "reason"],
        properties: { decision: { type: "string", enum: ["deferred", "rejected"] }, reason },
      },
    ],
  },
  Decision: object({
    id: integer(1),
    requestId: integer(1),
    decidedBy: integer(2),
    decidedByName: text("Sami Trabelsi"),
    cycleId: nullable({ ...integer(1), description: "Cycle visé (acceptation) ou quitté (report d'une demande acceptée)" }),
    decision,
    reason: text("Prioritaire pour l'équipe commerciale"),
    createdAt: dateTime,
  }),
  DecisionList: object({ data: list("Decision") }),
};

export const swaggerSpec = swaggerJsdoc({
  failOnErrors: true,
  definition: {
    openapi: "3.0.3",
    info: {
      title: "API Fair Share",
      version: "1.0.0",
      description:
        "Demandes des parties prenantes arbitrées selon la capacité d'un cycle. " +
        "Pour les routes protégées : se connecter avec /api/auth/login, puis coller le jeton dans « Authorize ».",
    },
    tags: [
      { name: "Authentification" },
      { name: "Cycles" },
      { name: "Demandes" },
      { name: "Décisions" },
      { name: "Santé" },
    ],
    // Jeton exigé par défaut ; les routes publiques déclarent « security: [] »
    security: [{ bearerAuth: [] }],
    components: {
      securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" } },
      parameters: {
        Id: { name: "id", in: "path", required: true, schema: { type: "integer", minimum: 1 } },
        Page: { name: "page", in: "query", schema: { type: "integer", minimum: 1, default: 1 } },
        Limit: { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 100, default: 20 } },
      },
      responses: {
        BadRequest: error("Données, paramètres ou identifiant invalides"),
        Unauthorized: error("Jeton absent, invalide ou expiré"),
        Forbidden: error("Rôle non autorisé, ou demande d'un autre utilisateur"),
        NotFound: error("Ressource introuvable"),
      },
      schemas,
    },
  },
  // .ts avec tsx en développement, .js (commentaires conservés par tsc) dans dist/ en Docker.
  // Le glob exige des « / », y compris sous Windows.
  apis: [path.join(__dirname, "../routes/*.{ts,js}").replace(/\\/g, "/")],
});
