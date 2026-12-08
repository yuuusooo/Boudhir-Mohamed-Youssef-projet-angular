# Fair Share — Définition du projet

Projet individuel Angular (cours Angular, ICE4). Application web de priorisation des demandes adressées à une équipe d'ingénierie, sous capacité limitée.

> Statut : document de cadrage (issue #2), aligné sur les décisions du 2026-12-08. Le DDL du §5 et les routes du §7 sont des **spécifications** : rien n'est encore implémenté ni testé, sauf le socle backend (route de santé, Docker db + backend).

## 1. Description et problématique

Des **parties prenantes** (équipes métier, support, direction…) soumettent des demandes à une équipe d'ingénierie. Le **responsable ingénierie** (lead) estime chaque demande et arbitre face à une **capacité limitée par cycle** (jours-hommes). Chaque décision (acceptée, reportée, rejetée) est consignée avec sa raison.

Règle distinctive : accepter une demande qui dépasse la capacité du cycle est **refusé** (409) tant qu'une autre demande acceptée n'est pas reportée. L'API propose alors des candidats au report.

**Frictions visées** : demandes vagues, « tout est urgent », coût invisible pour le demandeur, décisions sans trace. Ces constats viennent de l'expérience courante ; aucune étude n'est citée.

**Méthodes établies appliquées** (références à chercher et vérifier avant toute citation dans le README) : formulaire de demande structuré, score RICE, limites de travail en cours (Kanban), capacité fixe par cycle (Shape Up), journal de décisions inspiré des ADR.

**Positionnement** : le projet ne prétend pas inventer une méthode. Des outils commerciaux de priorisation existent (Productboard, airfocus…). L'intérêt est un outil minimal qui impose la contrainte de capacité et la traçabilité.

## 2. Utilisateurs et rôles

| Rôle | Description | Droits principaux |
|---|---|---|
| `stakeholder` | Partie prenante | Soumet, modifie et supprime ses demandes (tant qu'elles sont `submitted`) ; consulte ses demandes, les cycles et le journal de décisions de ses demandes |
| `lead` | Responsable ingénierie | Gère les cycles ; estime ; accepte, reporte, rejette ; consulte toutes les demandes et le résumé d'un cycle |

Pas de rôle `admin` : il casserait la règle « POST /requests réservé au stakeholder ». Pour tester : créer un compte de chaque rôle à l'inscription.

Limite connue : l'inscription est ouverte avec choix du rôle, sans vérification d'identité (à signaler dans le rapport).

## 3. Exigences et cas d'utilisation

### Exigences fonctionnelles
- Inscription, connexion, session par jeton.
- Le stakeholder soumet une demande structurée : titre, problème, objectif, valeur attendue (optionnelle), portée, impact, échéance souhaitée (avec justification si renseignée).
- Le lead estime (effort en jours-hommes, confiance) ; le score RICE est calculé.
- Le lead gère des cycles (dates + capacité).
- Le lead accepte, reporte ou rejette une demande avec une raison obligatoire ; la décision est journalisée.
- Accepter est refusé si la capacité du cycle serait dépassée (409 + suggestions).
- Le lead consulte un tableau de bord de cycle : capacité utilisée et restante, demandes acceptées, file d'attente triée par score.

### Cas d'utilisation
| # | Acteur | Cas |
|---|---|---|
| UC1 | Visiteur | S'inscrire, se connecter |
| UC2 | Stakeholder | Soumettre une demande |
| UC3 | Stakeholder | Modifier ou supprimer sa demande tant qu'elle est `submitted` |
| UC4 | Stakeholder | Suivre ses demandes et lire la raison des décisions |
| UC5 | Lead | Créer, modifier, supprimer un cycle |
| UC6 | Lead | Estimer ou ré-estimer une demande |
| UC7 | Lead | Accepter une demande dans un cycle (contrôle de capacité) |
| UC8 | Lead | Reporter ou rejeter une demande avec raison |
| UC9 | Lead | Consulter le tableau de bord d'un cycle |

### Exigences non fonctionnelles
- `docker compose up --build` lance toute l'application ; démarrage sur la machine du professeur.
- Aucun secret dans le dépôt (`.env.example` uniquement).
- Interface et rapport en français.

## 4. Hypothèses et décisions

### Hypothèses métier
- **H1** Capacité **par cycle** (dates + capacité en jours-hommes). Validée.
- **H2** Deux rôles : `stakeholder` et `lead`. Pas d'admin.
- **H3** Effort en **jours-hommes**. Validée.
- **H4** Inscription ouverte avec choix du rôle. Validée.
- **H5** Score **RICE** : `score = portée × impact × (confiance / 100) / effort`, arrondi à 2 décimales. Portée et impact saisis par la partie prenante ; effort et confiance par le lead. Échelles usuelles (à vérifier avant citation) : impact ∈ {0,25 ; 0,5 ; 1 ; 2 ; 3}, confiance ∈ {50, 80, 100}. Validée.

### Décisions techniques
| # | Décision |
|---|---|
| D1 | MySQL 8.0 (`mysql:8.0`), `mysql2`, requêtes SQL paramétrées dans une couche `repositories`, pas d'ORM |
| D2 | Backend TypeScript (`tsx` en dev, `tsc` au build) |
| D3 | Validation avec Zod |
| D4 | Swagger : `swagger-jsdoc` + `swagger-ui-express`, annotations au-dessus des routes |
| D5 | Hachage des mots de passe : `bcryptjs` |
| D6 | JWT d'accès seul, 1 h, en-tête `Authorization: Bearer`, stocké en `localStorage` (risque XSS à discuter dans le rapport) |
| D7 | Nginx sert l'application et relaie `/api` vers le backend (même origine, pas de CORS) |
| D8 | Angular CLI 21.2.24 (Node 24.12.0, npm 11.6.2) ; tests avec l'exécuteur par défaut du projet généré |

Choix du socle : Express 5 (erreurs async gérées nativement), sortie CommonJS (`module: nodenext`), pas de `dotenv`, pas de `cors`, image `node:24-slim` (pas Alpine : binaires natifs de TypeScript 7), port de `db` non publié sur l'hôte.

Docker : valeurs par défaut de démonstration dans le compose (`${VAR:-valeur}`), en plus de `.env.example`, marquées « démonstration uniquement ».

Ports : application `http://localhost:4200`, API `http://localhost:5000`, Swagger `http://localhost:5000/api-docs`.

## 5. Base de données

### ERD

```mermaid
erDiagram
    USERS ||--o{ REQUESTS : "soumet"
    USERS ||--o{ DECISIONS : "prend"
    CYCLES ||--o{ REQUESTS : "accueille (acceptées)"
    CYCLES ||--o{ DECISIONS : "concerne"
    REQUESTS ||--o{ DECISIONS : "journal"

    USERS {
        int id PK
        varchar name
        varchar email UK
        varchar password_hash
        enum role
        datetime created_at
    }
    CYCLES {
        int id PK
        varchar name
        date start_date
        date end_date
        decimal capacity_days
        datetime created_at
    }
    REQUESTS {
        int id PK
        int requester_id FK
        int cycle_id FK "NULL"
        varchar title
        text problem
        text goal
        text expected_value "NULL"
        int reach
        decimal impact
        date desired_deadline "NULL"
        text deadline_reason "NULL"
        decimal effort_days "NULL"
        tinyint confidence "NULL"
        decimal score "NULL"
        enum status
        datetime created_at
        datetime updated_at
    }
    DECISIONS {
        int id PK
        int request_id FK
        int decided_by FK
        int cycle_id FK "NULL"
        enum decision
        text reason
        datetime created_at
    }
```

### DDL (MySQL 8.0.16+ pour les `CHECK`) — non testé

```sql
CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('stakeholder','lead') NOT NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cycles (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  start_date    DATE NOT NULL,
  end_date      DATE NOT NULL,
  capacity_days DECIMAL(6,1) NOT NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (end_date >= start_date),
  CHECK (capacity_days > 0)
);

CREATE TABLE requests (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  requester_id     INT NOT NULL,
  cycle_id         INT NULL,
  title            VARCHAR(150) NOT NULL,
  problem          TEXT NOT NULL,
  goal             TEXT NOT NULL,
  expected_value   TEXT NULL,
  reach            INT NOT NULL,
  impact           DECIMAL(3,2) NOT NULL,
  desired_deadline DATE NULL,
  deadline_reason  TEXT NULL,
  effort_days      DECIMAL(5,1) NULL,
  confidence       TINYINT NULL,
  score            DECIMAL(10,2) NULL,
  status           ENUM('submitted','estimated','accepted','deferred','rejected') NOT NULL DEFAULT 'submitted',
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (requester_id) REFERENCES users(id)  ON DELETE RESTRICT,
  FOREIGN KEY (cycle_id)     REFERENCES cycles(id) ON DELETE RESTRICT,
  CHECK (reach >= 1),
  CHECK (impact IN (0.25, 0.5, 1, 2, 3)),
  CHECK (desired_deadline IS NULL OR deadline_reason IS NOT NULL),
  CHECK (effort_days IS NULL OR effort_days > 0),
  CHECK (confidence IS NULL OR confidence IN (50, 80, 100)),
  INDEX idx_requests_status_score (status, score),
  INDEX idx_requests_cycle (cycle_id)
);

CREATE TABLE decisions (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  request_id INT NOT NULL,
  decided_by INT NOT NULL,
  cycle_id   INT NULL,
  decision   ENUM('accepted','deferred','rejected') NOT NULL,
  reason     TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (request_id) REFERENCES requests(id) ON DELETE CASCADE,
  FOREIGN KEY (decided_by) REFERENCES users(id)    ON DELETE RESTRICT,
  FOREIGN KEY (cycle_id)   REFERENCES cycles(id)   ON DELETE SET NULL
);
```

Notes :
- `decisions` est un journal en ajout seul.
- Le score est **stocké** (il ne change qu'à l'estimation) et calculé par une seule fonction pure du service `score` (testable).
- `requests.cycle_id` n'est renseigné que pour les demandes `accepted`.
- MySQL n'exécute les scripts de `/docker-entrypoint-initdb.d` (donc `init.sql`) que sur un volume vide : après toute modification, `docker compose down -v`.

## 6. Règles métier

### Cycle de vie d'une demande

| Statut | Actions possibles |
|---|---|
| `submitted` | modifier, supprimer (demandeur) ; estimer ; reporter ; rejeter |
| `estimated` | ré-estimer ; accepter ; reporter ; rejeter |
| `accepted` | reporter (libère la capacité, `cycle_id` repasse à NULL) |
| `deferred` | ré-estimer ; accepter ; rejeter |
| `rejected` | terminal |

Accepter exige effort et confiance renseignés et un `cycleId`.

### Capacité
- Capacité utilisée d'un cycle = somme des `effort_days` des demandes `accepted` du cycle.
- Accepter est permis si et seulement si `utilisée + effort ≤ capacity_days`.
- Sinon : **409** avec suggestions (demandes acceptées de plus faible score dont le report libère assez ; heuristique gloutonne).
- L'acceptation s'exécute dans une transaction avec `SELECT ... FOR UPDATE` sur le cycle.
- Baisser la capacité d'un cycle sous la valeur utilisée : 409. Supprimer un cycle contenant des demandes acceptées : 409.

## 7. API

Base `/api`, JSON en `camelCase`. Format d'erreur :

```json
{ "error": { "status": 400, "code": "VALIDATION_ERROR", "message": "…", "details": null } }
```

Listes : `?page&limit`, réponse `{ data, page, limit, total }`. Id non entier : 400 ; absent : 404 ; non connecté : 401 ; mauvais rôle ou propriété : 403. Route de santé du socle : `GET /api/health`.

| Méthode | Chemin | Accès | Codes |
|---|---|---|---|
| POST | /auth/register | public | 201, 400, 409 |
| POST | /auth/login | public | 200, 400, 401 |
| GET | /auth/me | connecté | 200, 401 |
| GET | /cycles | connecté | 200, 401 |
| GET | /cycles/:id | connecté | 200, 400, 401, 404 |
| GET | /cycles/:id/summary | lead | 200, 400, 401, 403, 404 |
| POST | /cycles | lead | 201, 400, 401, 403 |
| PUT | /cycles/:id | lead | 200, 400, 401, 403, 404, 409 |
| DELETE | /cycles/:id | lead | 204, 400, 401, 403, 404, 409 |
| GET | /requests | connecté (stakeholder : les siennes) | 200, 400, 401 |
| GET | /requests/:id | connecté (stakeholder : la sienne) | 200, 400, 401, 403, 404 |
| POST | /requests | stakeholder | 201, 400, 401, 403 |
| PUT | /requests/:id | demandeur, si `submitted` | 200, 400, 401, 403, 404, 409 |
| DELETE | /requests/:id | demandeur, si `submitted` | 204, 400, 401, 403, 404, 409 |
| PATCH | /requests/:id/estimate | lead | 200, 400, 401, 403, 404, 409 |
| GET | /requests/:id/decisions | connecté | 200, 400, 401, 403, 404 |
| POST | /requests/:id/decisions | lead | 201, 400, 401, 403, 404, 409 |

`/cycles/:id/summary` : capacité utilisée et restante, demandes acceptées, file d'attente (estimées ou reportées, triées par score décroissant). Les stakeholders lisent les cycles (liste et détail).

### Validation (Zod)
- Inscription : nom 2–100, e-mail valide, mot de passe ≥ 8, rôle.
- Cycle : nom, dates valides (fin ≥ début), capacité > 0.
- Demande : titre 3–150, problème et objectif ≥ 10 caractères, portée entier ≥ 1, impact dans l'échelle, justification ≥ 10 caractères obligatoire si échéance.
- Estimation : effort > 0, confiance dans l'échelle.
- Décision : valeur dans l'enum, raison ≥ 10 caractères, `cycleId` obligatoire si `accepted`.

### Structure backend visée

```
backend/
  Dockerfile, package.json, tsconfig.json
  db/init.sql
  src/
    server.ts, app.ts
    config/        env, db, swagger
    routes/ controllers/ repositories/ validators/
    services/      (dont score)
    middlewares/   authenticate, authorizeRole, validate, notFound, errorHandler
    errors/AppError.ts
```

## 8. Frontend Angular

Standalone partout, `@if` / `@for`, routes de features chargées à la demande.

- **Structure** : `core/` (AuthService, intercepteurs, guards, AppShell), `shared/`, `features/{auth, requests, cycles}`.
- **Composants** : `StatusBadge` (@Input status, pipe `statusLabel`), `CapacityBar` (@Input used, capacity), `EmptyState`, `RequestListPage`, `RequestFilterBar` (@Output filtersChange), `RequestCard` (@Input request, @Output opened), `RequestFormPage`, `RequestDetailPage` (:id), `EstimateForm` (@Input request, @Output estimated), `DecisionForm` (@Input request, cycles, @Output decided), `DecisionLog` (@Input decisions), `CycleListPage`, `CycleFormPage`, `CycleDashboardPage` (:id), `LoginPage`, `RegisterPage`.
- **Services** : `AuthService` (signaux `currentUser`, `token` ; calculés `isLoggedIn`, `role`), `RequestsService` et `CyclesService` (seuls à utiliser HttpClient), `RequestsStore` (signaux `items`, `loading`, `error`, `filters` + valeurs calculées).
- **Validateurs personnalisés** : `deadlineReasonValidator` (échéance saisie ⇒ justification ≥ 10 caractères), `dateRangeValidator`. **Pipe personnalisé** : `statusLabel`.
- **Bonus** : `authGuard`, `roleGuard`, `authInterceptor` (jeton), `errorInterceptor` (401 et erreurs).
- **Tests** : `RequestsService` (avec `HttpTestingController`) et un composant (`RequestCard` ou `RequestFormPage`).

### Routes

| Chemin | Accès |
|---|---|
| `/` | redirige vers `/demandes` |
| `/connexion`, `/inscription` | visiteur |
| `/demandes` | connecté |
| `/demandes/nouvelle` | stakeholder |
| `/demandes/:id` | connecté |
| `/demandes/:id/modifier` | stakeholder propriétaire |
| `/cycles` | connecté |
| `/cycles/nouveau`, `/cycles/:id/modifier`, `/cycles/:id` | lead |
| `**` | page introuvable |

Les droits côté interface sont un confort ; la sécurité est dans l'API.

## 9. Docker

**Existant (socle)** : `docker-compose.yml` avec `db` (`mysql:8.0`, volume `db_data`, healthcheck, port non publié) et `backend` (build `./backend`, port `5000`, dépend de `db` sain) ; `backend/Dockerfile` multi-étapes `node:24-slim` ; `backend/.dockerignore` ; `.env.example`.

**À faire** : service `frontend` (Dockerfile multi-étapes Node puis Nginx, `try_files` vers `index.html`, relais `/api`) ; `init.sql` monté dans `db` ; `JWT_SECRET` et `JWT_EXPIRES_IN` dans `.env.example` ; vérification depuis un clone propre et test de persistance après recréation des conteneurs.

## 10. Feuille de route et Kanban

Date limite : **2026-12-12**.

| Séance | Date | Contenu |
|---|---|---|
| 1 | 07/12 | Dépôt, Kanban, issues, socle Express, compose db + backend |
| 2 | 08/12 | Cadrage (#2), `init.sql` + auth JWT et rôles (#4) |
| 3 | 09/12 | CRUD cycles et demandes, estimation/score, décisions et capacité, Swagger |
| 4 | 10/12 | Socle Angular, auth, guards, intercepteurs, écrans des demandes |
| 5 | 11/12 | Écrans des cycles, tests, Docker frontend, clone propre, README |
| — | 12/12 | Rapport PDF, présentation, marge |

Le plan est serré, en particulier le 9 décembre. Si le temps manque : retirer le facteur confiance du score RICE, réduire la présentation.

Projet Kanban « Suivi du projet - Fair Share » (colonnes : Backlog, À faire, En cours, En revue, Terminé) :

| # | Titre | Date prévue |
|---|---|---|
| 1 | Dépôt, Kanban et structure du projet | 7 déc |
| 2 | Cadrage et conception | 8 déc |
| 3 | Backend : socle Express, configuration, erreurs, route de santé, Docker | 7 déc |
| 4 | Base de données `init.sql` et authentification JWT avec rôles | 8 déc |
| 5 | Backend : CRUD des cycles et des demandes | 9 déc |
| 6 | Backend : estimation, score RICE, décisions et règle de capacité | 9 déc |
| 7 | Backend : documentation Swagger complète | 9 déc |
| 8 | Frontend : socle Angular, AuthService, guards, intercepteurs | 10 déc |
| 9 | Frontend : écrans des demandes, formulaires, validateurs, pipe, store Signals | 10 déc |
| 10 | Frontend : écrans des cycles, tableau de bord, estimation et décision, états | 11 déc |
| 11 | Tests unitaires : un service et un composant | 11 déc |
| 12 | Docker : frontend Nginx et vérification depuis un clone propre | 11 déc |
| 13 | README avec capture Swagger | 11 déc |
| 14 | Rapport PDF et présentation | 12 déc |

Workflow Git : une branche `feature/...` par fonctionnalité, une PR par branche, commits `feat:`, `fix:`, `docs:`, `test:`, `chore:`.
