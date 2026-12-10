# context.md — Fair Share (source de vérité)

Dernière mise à jour : 2026-12-10, séance 3 en cours. Séances 0 à 2 terminées et fusionnées (PR #15, #16, #17, #18). Séance 3 : #5 (CRUD cycles et demandes) codé et testé par Youssef sur son Docker, branche `feature/crud-cycles-demandes` (commandes de commit, push et PR données ; état de la PR non rapporté). **Ce qui est testé et par qui est dit au §11** : Claude ne touche ni au dépôt de Youssef, ni à son Docker, ni au navigateur ; Youssef lance les commandes et colle les sorties. Claude peut compiler et tester un patch dans son propre bac à sable (copie reconstituée depuis les fichiers collés, avec MariaDB et non MySQL 8.0) avant de le livrer, à condition de le dire ; cela ne remplace pas les tests de Youssef.

## 0. Instructions pour Claude (à lire en premier)
- Étudiant : Youssef (Boudhir Mohamed Youssef, GitHub `yuuusooo`). Questions courtes et ciblées : répondre de façon efficace. Il corrige Claude quand c'est faux (et a souvent raison). Il préfère un code propre et minimal, sans défensif ni sur-ingénierie. Il doit comprendre et défendre chaque choix à l'oral.
- **Ne pas coder ni donner d'instructions d'exécution avant que Youssef dise « go ».** Avant cela, poser les questions nécessaires. **Ne rien supposer** : si une information manque (contenu d'un fichier, résultat d'une commande, état d'une PR), la demander.
- **Youssef a une limite d'usage (fenêtre de 5 h)** : réponses courtes, pas de répétition, pas de récapitulatif inutile.
- Méthode : un jalon à la fois, **un patch (`git apply`) par jalon**, une branche et une PR par fonctionnalité. Claude explique l'objectif, les fichiers touchés et les décisions clés, livre le patch, puis attend le retour de Youssef. Les correctifs sont de petits patchs successifs. Pas de fichiers entiers renvoyés.
- Un patch qui modifie un fichier existant n'est généré que sur le contenu **actuel** de ce fichier (Youssef le colle). Les créations de fichiers neufs et les fichiers binaires peuvent être copiés directement. Un fichier existant mais vide peut être collé en entier.
- Ne jamais affirmer qu'une fonctionnalité marche sans l'avoir vérifiée. Dire ce qui a été testé, où, et par qui. Demander la sortie exacte des commandes (« tout est bon » ne suffit pas).
- Ne rien inventer (captures, résultats de tests, affirmations). Lister ce qui est incomplet.
- Ne pas trancher en silence une décision d'architecture : proposer des options avec une recommandation.
- Langue : conversation en français ou anglais selon Youssef (en pratique, surtout l'anglais). Interface de l'application et rapport en français.
- Scaffolding par commandes (`ng new`, `npm init`, `npm install`) et non par patch.
- Environnement de Youssef : **Windows 11, PowerShell** (pas de `touch`, utiliser `New-Item`). Docker Desktop doit être lancé avant toute commande `docker compose`.
- Ne pas affirmer une cause sans l'avoir vérifiée (un diagnostic faux sur l'échec d'un `git apply` a coûté deux échanges le 10/12) : donner une commande de vérification ou écrire « hypothèse ».
- Livraison des patchs : fichiers `.patch` et script PowerShell de vérification (`smoke-5.ps1`) placés par Youssef dans `C:\dev\patches\`, **hors dépôt, ne jamais commiter**. Appliquer avec `git apply --ignore-whitespace` (sans l'option, `git apply` a échoué sur `app.ts` ; cause probable : `app.ts` n'a pas de retour à la ligne final). Le code du backend est copié dans l'image Docker : relancer `docker compose up --build -d` après chaque patch backend.

## 1. Projet
**Fair Share** : application web où des **parties prenantes** soumettent des demandes à une équipe d'ingénierie. Le **responsable ingénierie** les estime et les arbitre face à une **capacité limitée par cycle**. Chaque décision (acceptée, reportée, rejetée) est consignée avec sa raison. Règle distinctive : accepter une demande qui dépasse la capacité du cycle est refusé tant qu'une autre n'est pas reportée.
- Méthodes établies appliquées (**sources à chercher et vérifier avant citation dans le README**) : formulaire de demande structuré, score RICE, limites de travail en cours (Kanban), capacité fixe (Shape Up), journal de décisions inspiré des ADR.
- Positionnement honnête : ne pas prétendre inventer une méthode. Il existe des outils de priorisation commerciaux (Productboard, airfocus…).
- Projet précédent écarté : NOVA (pollution plastique). Idée fundraiser 3D abandonnée.
- Cause du choix : frictions ingénieurs/parties prenantes (demandes vagues, tout urgent, coût invisible, décisions sans trace). Constats issus de l'expérience courante, **pas d'étude citée**. Le professeur est cadre senior.

## 2. Énoncé du professeur (résumé fidèle)
- Projet individuel, **sujet unique par étudiant** (un sujet qui ne couvre pas les principes obligatoires est refusé). Sujet attendu approuvé par le professeur (Youssef pense qu'il le sera ; **approbation non confirmée**).
- **Angular obligatoire** : composants réutilisables (`@Input`/`@Output`) ; directives structurelles (`*ngIf`/`*ngFor` ou `@if`/`@for`) + au moins un pipe personnalisé ; services et injection de dépendances ; routage avec paramètres ; formulaires réactifs avec validateur personnalisé ; HttpClient avec CRUD complet ; état par services et Signals ; tests unitaires d'au moins un service et un composant. **Bonus** : guards, intercepteurs (jeton + erreurs).
- **API** : au choix (ici Node/Express). Minimum 2 entités avec CRUD complet. Swagger UI sur `/swagger` ou `/api-docs`. Chaque endpoint documenté : description, paramètres, corps, codes de réponse. **Capture de Swagger UI dans le README.**
- **Docker** : `docker compose up --build` lance tout. Dockerfile frontend multi-étapes (Node puis Nginx), Dockerfile API, `docker-compose.yml`, `.dockerignore`, `.env.example` (aucun secret dans le dépôt). README : prérequis, commande, URL (exemple : app `http://localhost:4200`, Swagger `http://localhost:5000/swagger`). **Le projet doit démarrer sur la machine du professeur**, sinon pénalité à la soutenance.
- **GitHub** : l'énoncé demande un dépôt dans l'organisation du cours (`https://github.com/Angluar-ICE4`), nommé `nom-prenom-projet-angular`, après envoi du nom d'utilisateur GitHub via Classroom et acceptation de l'invitation, professeur ajouté comme collaborateur. **Youssef travaille dans son dépôt personnel** (privé) et invite lui-même le professeur. À confirmer avec le professeur que c'est accepté ; sinon transfert possible vers l'organisation (Settings, Transfer).
- Structure du dépôt : `README.md`, `docker-compose.yml`, `.env.example`, `frontend/` (+ Dockerfile), `backend/` (+ Dockerfile), `docs/`, `rapport/`, `presentation/`.
- Git : une branche par fonctionnalité, commits réguliers et clairs, Pull Requests, pas de commit massif la veille. **La régularité sur le semestre est évaluée** : ne jamais antidater ni fabriquer de commits.
- Kanban GitHub Projects : `Suivi du projet - Fair Share`, colonnes 📌 Backlog, 📝 À faire, 🔄 En cours, 👀 En revue, ✅ Terminé. Chaque tâche = une Issue (responsable, description, date limite, état).
- Livrables : dépôt complet, application via Docker, **rapport PDF**, support de présentation, **soutenance individuelle avec démonstration**.
- Évaluation : couverture des principes obligatoires, bonus, qualité du code, qualité de Swagger, conteneurisation, gestion de projet (Kanban, Issues, PR), régularité des commits, qualité du README, du rapport et de la soutenance, **maîtrise personnelle du code**. Plagiat ou code généré sans compréhension : sanction. Sources externes à citer dans le README (y compris l'assistance par IA : **politique du professeur à vérifier**).
- **Non précisés** : date de soutenance, langue exigée du rapport (le brief de Youssef dit français).

## 3. Calendrier
- **Date limite : 2026-12-12** (indiquée par Youssef le 2026-12-07 ; à reconfirmer si un doute). Youssef dispose de **4 à 5 séances**, environ une par jour du 7 au 12 décembre (à reconfirmer).
- Plan en 5 séances : (1) dépôt, Kanban, socle Express + Docker ; (2) `init.sql`, auth, puis CRUD cycles et demandes ; (3) estimation, décisions, Swagger, socle Angular ; (4) écrans Angular, tests ; (5) Docker frontend, clone propre, README, rapport. **Ce plan est serré** : le 9 décembre porte beaucoup (issues 5 à 7). Dates des issues à ajuster si besoin.
- Compression envisagée si le temps manque : retirer le facteur confiance du score RICE ; réduire la présentation.
- 10/12 : #5 fait (en revue). Objectif du jour annoncé par Youssef : #6, #7, puis #8 ou #9 si possible. Le calendrier a glissé d'une séance par rapport au plan : dates des issues à ajuster.

## 4. Hypothèses métier
- H1 capacité **par cycle** (dates + capacité en jours-hommes). **Validée.**
- H2 **deux rôles** : `stakeholder` (partie prenante) et `lead` (responsable ingénierie). Youssef a d'abord demandé un rôle `admin`, puis a dit qu'on peut l'omettre s'il n'est pas nécessaire ; Claude a recommandé de l'abandonner (il casse la règle « POST /requests réservé au stakeholder ») et Youssef ne l'a pas contesté. **Pas d'admin.** Pour les tests : créer un compte stakeholder et un compte lead à l'inscription.
- H3 effort en **jours-hommes**. **Validée.**
- H4 **inscription ouverte** avec choix du rôle (limite : pas de vérification d'identité, à mentionner dans le rapport). **Validée.**
- H5 score **RICE** : `score = portée × impact × (confiance/100) / effort`, arrondi à 2 décimales. Portée et impact saisis par la partie prenante, effort et confiance par le responsable. Échelles usuelles **à vérifier avant citation** : impact ∈ {0,25 ; 0,5 ; 1 ; 2 ; 3}, confiance ∈ {50, 80, 100}. **Validée.**

## 5. Décisions techniques
- D1 **MySQL 8.0** (image Docker `mysql:8.0`), `mysql2`, requêtes SQL paramétrées dans une couche `repositories`, **pas d'ORM**. (Youssef a MySQL 8.0.46 en local ; sans effet sur le projet, qui utilise Docker.)
- D2 backend TypeScript (`tsx` en dev, `tsc` au build). D3 Zod. D4 `swagger-jsdoc` + `swagger-ui-express`, annotations au-dessus des routes. D5 `bcryptjs`. D6 JWT d'accès seul, 1 h, `Authorization: Bearer`, `localStorage` (risque XSS à discuter dans le rapport). D7 Nginx sert l'application et relaie `/api` vers le backend (même origine, pas de CORS). **D2 à D7 acceptées par défaut.**
- D8 Angular : Angular CLI 21.2.24 (Node 24.12.0, npm 11.6.2). Tests : exécuteur par défaut du projet généré.
- Docker : valeurs par défaut de démonstration dans le compose (`${VAR:-valeur}`) en plus de `cp .env.example .env` (sous Windows : `copy .env.example .env`) dans le README, clairement marquées « démonstration uniquement ». Acceptées par défaut.
- Choix du socle (séance 1) : Express 5 (erreurs async gérées nativement), sortie CommonJS (`module: nodenext`, pas d'extensions `.js` dans les imports), pas de `dotenv`, pas de `cors`, image `node:24-slim` (pas Alpine : TypeScript 7 a des binaires natifs), port de `db` **non publié** sur l'hôte (MySQL local de Youssef sur 3306).
- D9 (08/12) bibliothèque JWT : `jsonwebtoken` (+ `@types/jsonwebtoken`), HS256, payload `{ id, role }`, `expiresIn` 1 h via `JWT_EXPIRES_IN` (défaut `1h` dans `env.ts`). `bcryptjs` (coût 10), `zod` 4.
- Ports : app `http://localhost:4200`, API `http://localhost:5000`, Swagger `http://localhost:5000/api-docs`.
- Décisions de #5 (10/12), à pouvoir défendre à l'oral :
  - D10 messages Zod en français : `z.config(z.locales.fr())` dans `app.ts` ; messages propres pour les règles métier. Pas de bascule de langue.
  - D11 lecture SQL : `DATE_FORMAT(col, '%Y-%m-%d')` pour les `DATE` (chaîne AAAA-MM-JJ, pas de décalage de fuseau) et `CAST(col AS DOUBLE)` pour les `DECIMAL` (nombres JSON et non chaînes ; `CAST AS DOUBLE` exige MySQL ≥ 8.0.17).
  - D12 pagination : `pool.query` (et non `execute`) pour `LIMIT ? OFFSET ?`, refusé par les requêtes préparées de MySQL 8. Défauts : `page` 1, `limit` 20, maximum 100.
  - D13 `validateQuery` range le résultat dans `res.locals.query` (en Express 5, `req.query` est en lecture seule) ; `router.param("id")` + `validateIdParam` donne le 400 pour un id non entier ; `validate` (corps) inchangé.
  - D14 erreurs sur une demande : 404 (absente), puis 403 (propriété), puis 409 (statut). Stakeholder : ses demandes seulement ; lead : toutes. `PUT` = remplacement complet, même schéma que `POST`.
  - D15 règles 409 des cycles : suppression d'un cycle référencé par des demandes acceptées = 409 `CYCLE_NOT_EMPTY` (erreur de clé étrangère `ER_ROW_IS_REFERENCED_2` convertie) ; baisse de capacité sous la valeur utilisée et `GET /cycles/:id/summary` reportés à #6 (suivi du Kanban).
  - D16 `updated_at` mis à jour explicitement par l'`UPDATE` des demandes (le vrai `init.sql` n'a pas été relu par Claude à cette séance).
  - D17 filtres de `GET /requests` : `status` (enum) et `cycleId`, en plus de `page` et `limit`.

## 6. Base de données (MySQL 8.0.16+ pour les `CHECK`) — `backend/db/init.sql` écrit (DDL du doc §5) ; **les 4 tables sont créées** (`SHOW TABLES` vu le 08/12) ; contraintes `CHECK` non éprouvées par des requêtes
- `users` : id PK, name VARCHAR(100), email VARCHAR(255) UNIQUE, password_hash VARCHAR(255), role ENUM('stakeholder','lead'), created_at.
- `cycles` : id PK, name VARCHAR(100), start_date DATE, end_date DATE, capacity_days DECIMAL(6,1), created_at. CHECK end_date ≥ start_date ; capacity_days > 0.
- `requests` : id PK, requester_id FK users (RESTRICT), cycle_id FK cycles NULL (RESTRICT), title VARCHAR(150), problem TEXT, goal TEXT, expected_value TEXT NULL, reach INT ≥ 1, impact DECIMAL(3,2) IN (0.25,0.5,1,2,3), desired_deadline DATE NULL, deadline_reason TEXT NULL, effort_days DECIMAL(5,1) NULL > 0, confidence TINYINT NULL IN (50,80,100), score DECIMAL(10,2) NULL, status ENUM('submitted','estimated','accepted','deferred','rejected') DEFAULT 'submitted', created_at, updated_at. CHECK (desired_deadline IS NULL OR deadline_reason IS NOT NULL). Index (status, score), (cycle_id).
- `decisions` (journal en ajout seul) : id PK, request_id FK requests (CASCADE), decided_by FK users (RESTRICT), cycle_id FK cycles NULL (SET NULL), decision ENUM('accepted','deferred','rejected'), reason TEXT, created_at.
- Le score est **stocké** (ne change qu'à l'estimation) et calculé par une seule fonction pure du service `score` (testable). `requests.cycle_id` n'est renseigné que pour les demandes acceptées.
- 10/12 : les `CHECK` restent non éprouvés (Zod rejette les valeurs invalides avant la base). Le vrai `init.sql` n'a pas été collé à la séance 3 ; Claude en a reconstitué une copie depuis ce §6 pour son bac à sable.
- **Piège Docker** : MySQL n'exécute les scripts de `/docker-entrypoint-initdb.d` (donc `init.sql`) que sur un volume vide. Après toute modification de `init.sql` : `docker compose down -v`.

## 7. Règles métier
**Cycle de vie d'une demande :**
- `submitted` : modifier ou supprimer (demandeur) ; estimer ; reporter ; rejeter.
- `estimated` : ré-estimer ; accepter ; reporter ; rejeter.
- `accepted` : reporter (libère la capacité, `cycle_id` repasse à NULL).
- `deferred` : ré-estimer ; accepter ; rejeter.
- `rejected` : terminal.
- Accepter exige effort et confiance renseignés (une demande reportée sans estimation ne peut pas être acceptée) et un `cycleId`.

**Capacité :** utilisée = somme des `effort_days` des demandes `accepted` du cycle. Accepter permis ssi `utilisée + effort ≤ capacity_days`. Sinon **409** avec suggestions : demandes acceptées de plus faible score dont le report libère assez (heuristique gloutonne). Acceptation dans une transaction avec `SELECT ... FOR UPDATE` sur le cycle. Baisser la capacité d'un cycle sous la valeur utilisée : 409. Supprimer un cycle qui contient des demandes acceptées : 409.

## 8. API (17 routes) — base `/api`, JSON `camelCase`
Erreur : `{ "error": { "status", "code", "message", "details" } }`. Listes : `?page&limit`, réponse `{ data, page, limit, total }`. Id non entier : 400 ; absent : 404 ; non connecté : 401 ; mauvais rôle ou propriété : 403.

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

- `/cycles/:id/summary` : capacité utilisée et restante, demandes acceptées, file d'attente (estimées ou reportées, triées par score décroissant).
- Les stakeholders peuvent lire les cycles (liste et détail).
- **Validation (Zod)** : inscription (nom 2–100, e-mail valide, mot de passe ≥ 8, rôle) ; cycle (nom, dates valides fin ≥ début, capacité > 0) ; demande (titre 3–150, problème et objectif ≥ 10 caractères, portée entier ≥ 1, impact dans l'échelle, justification ≥ 10 caractères obligatoire si échéance) ; estimation (effort > 0, confiance dans l'échelle) ; décision (valeur dans l'enum, raison ≥ 10 caractères, `cycleId` obligatoire si `accepted`).

**Implémenté le 08/12 :** `/auth/register`, `/auth/login`, `/auth/me`. `register` et `login` renvoient `{ token, user }` ; `me` renvoie l'utilisateur seul ; `user` = `{ id, name, email, role, createdAt }`, jamais le hash. Codes d'erreur : `VALIDATION_ERROR` (400), `INVALID_CREDENTIALS` (401, même message e-mail inconnu ou mot de passe faux), `UNAUTHORIZED` (401, jeton absent), `INVALID_TOKEN` (401), `EMAIL_TAKEN` (409), `FORBIDDEN` (403, `authorizeRole`). E-mail normalisé en minuscules ; mot de passe 8 à 72 caractères (limite bcrypt) ; l'unicité repose sur la contrainte `UNIQUE` (erreur `ER_DUP_ENTRY` convertie en 409). `authorizeRole` est écrit mais **jamais exercé** avant une route protégée par rôle (#5).

**Implémenté le 10/12 (#5, 10 routes sur 17) :** `GET /cycles` (connecté), `GET /cycles/:id` (connecté), `POST /cycles`, `PUT /cycles/:id`, `DELETE /cycles/:id` (lead), `GET /requests` (stakeholder : les siennes ; lead : toutes ; filtres `status`, `cycleId`, `page`, `limit`), `GET /requests/:id`, `POST /requests` (stakeholder), `PUT /requests/:id` et `DELETE /requests/:id` (stakeholder propriétaire, statut `submitted`). Réponse cycle : `{ id, name, startDate, endDate, capacityDays, createdAt }` (dates AAAA-MM-JJ, `capacityDays` nombre). Réponse demande : `{ id, requesterId, cycleId, title, problem, goal, expectedValue, reach, impact, desiredDeadline, deadlineReason, effortDays, confidence, score, status, createdAt, updatedAt }` (champs optionnels à `null`). Corps de demande : `title`, `problem`, `goal`, `reach`, `impact` obligatoires ; `expectedValue`, `desiredDeadline`, `deadlineReason` optionnels (justification obligatoire si échéance). Codes d'erreur ajoutés : `NOT_FOUND` (404, messages « Cycle introuvable », « Demande introuvable »), `VALIDATION_ERROR` (corps, paramètres de requête ou id), `FORBIDDEN` (403, rôle ou « Cette demande ne vous appartient pas »), `REQUEST_LOCKED` (409), `CYCLE_NOT_EMPTY` (409). Fichiers : `routes/{cycles,requests}`, `controllers/{cycle,request}Controller`, `services/{cycle,request}Service`, `repositories/{cycle,request}Repository`, `validators/{common,cycle,request}`, `middlewares/{validateId,validateQuery}`. `authorizeRole` est désormais exercé (403 vu sur Docker). **Pas encore** : `PATCH /requests/:id/estimate`, `/requests/:id/decisions` (GET, POST), `GET /cycles/:id/summary` (#6).

**Structure backend visée :** `backend/{Dockerfile, package.json, tsconfig.json, db/init.sql, src/{server.ts, app.ts, config/(env,db,swagger), routes/, controllers/, services/(dont score), repositories/, middlewares/(authenticate, authorizeRole, validate, notFound, errorHandler), validators/, errors/AppError}}`.

## 9. Frontend Angular (non commencé)
- Standalone partout, `@if`/`@for`, routes de features chargées à la demande. Structure : `core/` (AuthService, intercepteurs, guards, AppShell), `shared/`, `features/{auth, requests, cycles}`.
- Composants : `StatusBadge` (@Input status, pipe `statusLabel`), `CapacityBar` (@Input used, capacity), `EmptyState`, `RequestListPage`, `RequestFilterBar` (@Output filtersChange), `RequestCard` (@Input request, @Output opened), `RequestFormPage`, `RequestDetailPage` (:id), `EstimateForm` (@Input request, @Output estimated), `DecisionForm` (@Input request, cycles, @Output decided), `DecisionLog` (@Input decisions), `CycleListPage`, `CycleFormPage`, `CycleDashboardPage` (:id), `LoginPage`, `RegisterPage`.
- Services : `AuthService` (signaux currentUser, token ; calculés isLoggedIn, role), `RequestsService` et `CyclesService` (seuls à utiliser HttpClient), `RequestsStore` (signaux items, loading, error, filters + valeurs calculées).
- Validateurs personnalisés : `deadlineReasonValidator` (échéance saisie ⇒ justification ≥ 10 caractères) ; `dateRangeValidator`. Pipe personnalisé : `statusLabel`.
- Bonus : `authGuard`, `roleGuard`, `authInterceptor` (ajoute le jeton), `errorInterceptor` (401 et erreurs).
- Tests : `RequestsService` (avec `HttpTestingController`) + un composant (`RequestCard` ou `RequestFormPage`).
- Routes : `/` → `/demandes` ; `/connexion`, `/inscription` (visiteur) ; `/demandes` (connecté) ; `/demandes/nouvelle` (stakeholder) ; `/demandes/:id` (connecté) ; `/demandes/:id/modifier` (stakeholder propriétaire) ; `/cycles` (connecté) ; `/cycles/nouveau`, `/cycles/:id/modifier`, `/cycles/:id` (lead) ; `**` introuvable. Les droits côté interface sont un confort ; la sécurité est dans l'API.

## 10. Docker
**Existant (vérifié par sorties collées le 08/12) :**
- `docker-compose.yml` : `db` (`mysql:8.0`, variables `MYSQL_*` avec défauts de démonstration, volume nommé `db_data`, `./backend/db/init.sql` monté en lecture seule dans `/docker-entrypoint-initdb.d/`, healthcheck, port non publié) et `backend` (build `./backend`, `PORT`, `DB_*`, `JWT_SECRET` et `JWT_EXPIRES_IN` avec défauts de démonstration, port `${API_PORT:-5000}:5000`, `depends_on` db sain). Piège rencontré : un `volumes:` mal indenté ou des lignes `JWT_*` perdues cassent le compose ou le démarrage ; contrôler avec `docker compose config`.
- Après tout patch backend : `docker compose up --build -d` (le code est copié dans l'image).
- `backend/Dockerfile` multi-étapes `node:24-slim`, `backend/.dockerignore`.
- `.env.example` : `DB_*`, `API_PORT`, `JWT_SECRET`, `JWT_EXPIRES_IN`. Le secret du compose (`dev_fairshare_secret_...`) et celui de `.env.example` (`demo_secret_a_changer...`) **diffèrent** : à aligner, sans effet fonctionnel.
- Correctif socle (08/12) : MySQL 8.0 utilise `caching_sha2_password` ; sans TLS, `mysql2` refusait la connexion (`PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED`, `/api/health` en 500). Solution : `allowPublicKeyRetrieval: true` dans `config/db.ts` (acceptable car `db` n'est pas publié, réseau Docker interne ; à mentionner dans le rapport comme choix de démonstration).

**À faire :** service `frontend` (Nginx, `try_files` vers `index.html`, relais `/api`). Vérifier depuis un clone propre, et la persistance après recréation des conteneurs. Les valeurs de démonstration (dont `JWT_SECRET`) doivent être remplacées en production.

## 11. État (2026-12-10)
**Environnement :** Windows 11 x64, Node 24.12.0, npm 11.6.2, Git 2.51.2, Docker 28.5.1, Compose v2.40.0, Angular CLI 21.2.24, `gh` connecté (scope `project`). Dossier local : `C:\dev\Fair-share`. Backend : express 5.3.0, mysql2 3.26.1, tsx 4.23.15, typescript 7.0.2, bcryptjs, jsonwebtoken, zod (versions exactes dans `package.json`).

**Dépôt :** renommé par GitHub en `yuuusooo/Boudhir-Mohamed-Youssef-projet-angular` (le remote pointe vers ce nom). Youssef a répondu « all done » à la question sur l'invitation du professeur, l'approbation du sujet et la politique IA ; l'ordre nom/prénom du dépôt n'est pas rapporté. Date limite 2026-12-12 et une séance par jour : confirmés par Youssef le 08/12.

**Fait et vérifié (sorties vues par Claude) :**
- #1, #3 : socle Express + Docker, PR #16 fusionnée dans `main` (commit de fusion 5453c00). `docker compose ps` : `db` healthy, `backend` Up ; `GET /api/health` → `{"status":"ok"}` après le correctif `allowPublicKeyRetrieval`.
- #2 : `docs/fair-share-definition.md` (un fichier, en français, aligné sur ce context.md), PR #15 fusionnée. Les deux anciens fichiers de définition sont abandonnés. Références RICE, Kanban, Shape Up et ADR marquées « à vérifier avant citation » dans le doc.
- `context (3).md` (copie obsolète) supprimé, commit `chore:`.
- #4 (PR #17 fusionnée) : `init.sql` (4 tables créées, `SHOW TABLES` vu), auth JWT (voir §8). Tests `curl` vus : register 201 ×2 (stakeholder, lead), doublon 409, login 200, mauvais mot de passe 401, inscription invalide 400 (détails par champ), `/auth/me` 200, jeton invalide 401, jeton absent 401.
- #5 (10/12), branche `feature/crud-cycles-demandes`, deux patchs appliqués par Youssef (`git apply --ignore-whitespace`) : `smoke-5.ps1 -Part cycles` : 15 vérifications `OK` (401, 403 sur POST/PUT/DELETE par un stakeholder, 201, 400 fin avant début et capacité 0, liste, `limit=0` 400, détail, id non entier 400, id absent 404, PUT 200, DELETE 204 puis 404) ; `-Part requests` : 19 vérifications `OK` (403 pour le lead à la création, 201, 400 échéance sans justification et impact hors échelle, listes de A, de B vide et du lead avec filtre, statut invalide 400, 403 de B sur la demande de A, lead lit 200, PUT/DELETE du propriétaire, 403 pour B et le lead, 404 après suppression). Vu par Claude dans les sorties collées. Compilation `tsc` et tests `curl` aussi faits par Claude dans son bac à sable (MariaDB 10.11), dont les deux 409 avec statut forcé en SQL.

**Non vérifié :** les deux 409 de #5 (`REQUEST_LOCKED`, `CYCLE_NOT_EMPTY`) sur le Docker de Youssef (ils seront exercés en #6 quand une demande pourra être estimée ou acceptée) ; les `CHECK` du DDL par des insertions invalides ; démarrage depuis un clone propre ; persistance après `down`/`up` ; état de la PR de `feature/crud-cycles-demandes` (ouverte, fusionnée ?) non rapporté ; affichage des accents dans la console PowerShell (`├¿` : probablement l'encodage de la console, `chcp 65001` à essayer ; non vérifié).

**Pas encore fait :** estimation/score, décisions et capacité (#6), Swagger (#7), tout Angular (#8 à #11), Nginx/frontend Docker (#12), README avec capture Swagger (#13), rapport et présentation (#14). Message du champ `role` en français déjà en place dans `validators/auth.ts` ; les autres messages Zod par défaut sont en français depuis `z.config`.

**Questions ouvertes :** références RICE, Kanban, Shape Up, ADR à chercher et vérifier avant citation dans le README (demander à Youssef s'il veut que Claude les cherche) ; ordre nom/prénom du dépôt à valider avec le professeur.

## 12. Feuille de route (5 séances, une par jour du 7 au 12)
1. (07/12, fait) Dépôt, Kanban et issues, `context.md`, socle Express, compose db + backend.
2. (08/12, fait ; PR #15 à #18 fusionnées) Cadrage #2 (définition dans `docs/`), `init.sql` + auth JWT et rôles (#4). Vérif : inscription, connexion, accès par rôle.
3. (prévu le 09/12, réalisé à partir du 10/12 : CRUD cycles et demandes fait, en revue ; reste estimation/score, décisions et capacité, Swagger) Vérif : scénario de capacité dépassée, `/api-docs` affiche les 17 routes.
4. (10/12) Socle Angular, auth, guards, intercepteurs, écrans des demandes, formulaires, validateurs, pipe, store.
5. (11/12) Écrans des cycles, tableau de bord, estimation et décision, tests, Docker frontend, clone propre, README avec capture Swagger. (12/12) Rapport PDF, présentation, marge.
- Git : branches `feature/...`, une PR par branche, commits `feat:`, `fix:`, `docs:`, `test:`, `chore:`.

## 13. Kanban (projet n° 1, propriétaire `yuuusooo`, 14 issues, responsable : Youssef)
Colonnes : 📌 Backlog, 📝 À faire, 🔄 En cours, 👀 En revue, ✅ Terminé. Champ de date : « Target date ». **Le script de création a déjà été exécuté : ne pas le relancer (doublons).**

| # | Titre | Date prévue |
|---|---|---|
| 1 | Dépôt, Kanban et structure du projet | 7 déc |
| 2 | Cadrage et conception : cahier des charges, ERD, spécification API, architecture Angular | 7 déc (reporté au 8) — ✅ fusionné (PR #15) |
| 3 | Backend : socle Express, configuration, erreurs, route de santé, Docker (db + backend) | 7 déc — ✅ fusionné (PR #16) |
| 4 | Base de données init.sql et authentification JWT avec rôles | 8 déc — ✅ fusionné (PR #17) |
| 5 | Backend : CRUD des cycles et des demandes | 9 déc (réalisé le 10) — testé ; branche `feature/crud-cycles-demandes`, PR à fusionner (carte en 👀 En revue à l'ouverture de la PR) |
| 6 | Backend : estimation, score RICE, décisions et règle de capacité | 9 déc |
| 7 | Backend : documentation Swagger complète | 9 déc |
| 8 | Frontend : socle Angular, AuthService, guards, intercepteurs | 10 déc |
| 9 | Frontend : écrans des demandes, formulaires, validateurs, pipe, store Signals | 10 déc |
| 10 | Frontend : écrans des cycles, tableau de bord, estimation et décision, états | 11 déc |
| 11 | Tests unitaires : un service et un composant | 11 déc |
| 12 | Docker : frontend Nginx et vérification depuis un clone propre | 11 déc |
| 13 | README avec capture Swagger | 11 déc |
| 14 | Rapport PDF et présentation | 12 déc |

État du tableau le 10/12 (capture) : ✅ Terminé #1, #2, #3, #4 ; 📝 À faire #5, #6, #7 ; 📌 Backlog #8 à #14.

Déplacer une issue : En cours quand la branche est ouverte, En revue quand la PR est ouverte, Terminé quand elle est fusionnée. Le cartes du tableau n'affichent pas la date : la vérifier dans une vue Table.

## 14. Domaine : à maîtriser pour la soutenance
Youssef a peu d'expérience du domaine (échanges ingénieurs/managers). Le professeur, cadre senior, peut interroger le domaine. Six notions : partie prenante, estimation, capacité, score de priorité (RICE), compromis, décision tracée. Proposition en attente : fiche de synthèse en français et un scénario de démo concret (par exemple : l'équipe commerciale demande un export alors que le cycle est plein). À écrire si Youssef le demande.

## 15. Fichiers produits
`docs/fair-share-definition.md` : définition complète (description, rôles, exigences, hypothèses et décisions, ERD Mermaid, DDL, règles métier, API, Angular, Docker, feuille de route), en français, fusionnée dans `main`. Elle remplace les anciens `partie-1` et `partie-2`. `backend/db/init.sql` : les 4 tables. Backend (10/12) : voir le §8 pour la liste des fichiers du CRUD. En cas d'écart entre ce fichier et le doc, ce `context.md` fait foi ; mettre le doc à jour dans un commit `docs:`.

## 16. Pour démarrer la prochaine séance
1. Youssef colle ce fichier et la phrase d'objectif de la séance (prochain : #6 estimation, score RICE, décisions et règle de capacité, puis #7 Swagger).
2. Dire si la PR de `feature/crud-cycles-demandes` est fusionnée. Ensuite : `git checkout main`, `git pull`, nouvelle branche `feature/...`.
3. Coller le contenu **actuel** des fichiers que le patch modifiera (au minimum `app.ts`, `routes/requests.ts`, `services/requestService.ts`, `repositories/requestRepository.ts`, `validators/request.ts` ; la commande d'impression de `backend/src` est au §17.G), plus la sortie de `docker compose ps` et de `/api/health`.
4. Claude pose ses questions, puis attend « go » avant tout code.
5. À la fin de chaque séance, mettre à jour ce fichier et le commiter (`docs:`).

## 17. Annexe : commandes et procédures (PowerShell, Windows)
Claude n'a exécuté aucune de ces commandes : Youssef les lance et rapporte les erreurs exactes.

### A. Vérifier les versions
```
node -v
npm -v
git --version
gh --version
docker --version
docker compose version
npx @angular/cli version
```

### B. Dépôt (déjà fait)
Dépôt créé sur github.com (privé, sans README ni `.gitignore` ni licence), `git remote add origin`, `git push -u origin main`. Si le dépôt est renommé : `git remote set-url origin https://github.com/yuuusooo/<nouveau-nom>.git`. Ajouter le professeur : Settings, Collaborators, Add people. Ne jamais commiter `.env`.

### C. Kanban (déjà fait)
Projet n° 1 créé à la main, issues créées par script `gh issue create` + `gh project item-add` + `gh project item-edit` (exécuté une fois). Ne pas relancer.

### D. Workflow d'un jalon (branche, patch, PR)
```
git checkout main
git pull
git checkout -b feature/nom-de-la-fonctionnalite
git apply --check mon.patch     # essai à blanc : ne modifie rien
git apply mon.patch             # sous Windows, ajouter --whitespace=fix si nécessaire
git diff                        # relire les changements
# lancer les tests ou l'application, noter le résultat
git add -A
git commit -m "feat: description claire"
git push -u origin feature/nom-de-la-fonctionnalite
gh pr create --fill             # ou ouvrir la PR sur github.com
```
Après fusion de la PR : `git checkout main` puis `git pull`. Messages de commit : `feat:`, `fix:`, `docs:`, `test:`, `chore:`. Éviter `git am` : les commits doivent être ceux de Youssef. `.gitattributes` force LF, ce qui évite les échecs de patch dus aux fins de ligne. Un patch qui échoue à `--check` : renvoyer l'erreur exacte à Claude et coller le fichier concerné. Commiter aussi `package-lock.json` (nécessaire à `npm ci` dans Docker).

### E. Docker : commandes et vérifications
```
docker compose up --build      # démarre tout (Docker Desktop doit tourner)
docker compose ps              # état des conteneurs
docker compose logs -f backend # journaux du backend
docker compose down            # arrête, conserve les données
docker compose down -v         # arrête ET supprime le volume MySQL (nécessaire pour rejouer init.sql)
```
- Test de persistance : insérer une donnée, `docker compose down`, `docker compose up`, vérifier qu'elle est toujours là.
- Test de démarrage à froid : cloner le dépôt dans un autre dossier et lancer `docker compose up --build` sans `.env`.
- Premier démarrage de MySQL : environ 30 secondes avant que le backend démarre.
- URL : application `http://localhost:4200`, API `http://localhost:5000`, santé `http://localhost:5000/api/health`, Swagger `http://localhost:5000/api-docs`.
- Le build de l'image avec TypeScript 7 a fonctionné (08/12). Sous PowerShell, tester les `POST` avec un fichier JSON et `--data-binary "@fichier.json"` (les guillemets inline sont déformés) ; ne pas commiter ces fichiers.

### F. Ce qui n'existe pas encore
Estimation, score RICE, décisions et règle de capacité (#6), Swagger (#7), tout le frontend Angular et son Dockerfile Nginx, les tests, le README complet, le rapport, la présentation.

### G. Patchs et vérification (séance 3)
Application d'un patch (depuis `C:\dev\Fair-share`) :
```
git apply --check --ignore-whitespace C:\dev\patches\NOM.patch
git apply --ignore-whitespace C:\dev\patches\NOM.patch
git status -s
docker compose up --build -d
powershell -ExecutionPolicy Bypass -File C:\dev\patches\smoke-5.ps1 -Part cycles   # ou requests
```
Le script `smoke-5.ps1` (hors dépôt) crée ses comptes de test (`lead.s3@test.fr`, `stake.s3@test.fr`, `stakeb.s3@test.fr`, mot de passe `motdepasse123`, repris par un login si déjà existants) et affiche `OK` ou `FAIL` par vérification ; il écrit son corps JSON dans `%TEMP%`. Un script équivalent sera à écrire pour #6.

Impression de l'état et des fichiers du backend (copie dans le presse-papiers) :
```
& { git status -sb; git log --oneline -6; docker compose ps; "=== backend/package.json ==="; Get-Content backend\package.json; Get-ChildItem backend\src -Recurse -File | ForEach-Object { "=== $(Resolve-Path -Relative $_.FullName) ==="; Get-Content $_.FullName } } | Tee-Object -Variable out; $out | Set-Clipboard
```
Fin de séance : PR avec `git push -u origin feature/...` puis `gh pr create --fill --body "Closes #N"`.
