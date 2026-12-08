# context.md — Fair Share (source de vérité)

Dernière mise à jour : 2026-12-08, début de la séance 2. Séances 0 (cadrage) et 1 (socle Express + Docker) terminées. **Rien de ce qui est listé comme « fait » n'a été vérifié par Claude** : Claude ne peut pas toucher au dépôt, à Docker ni au navigateur. Ce qui a été testé est dit explicitement au §11.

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
- Environnement de Youssef : **Windows 11, PowerShell** (pas de `touch`, utiliser `New-Item`).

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
- Ports : app `http://localhost:4200`, API `http://localhost:5000`, Swagger `http://localhost:5000/api-docs`.

## 6. Base de données (MySQL 8.0.16+ pour les `CHECK`) — DDL **non testé**, `init.sql` **pas encore écrit**
- `users` : id PK, name VARCHAR(100), email VARCHAR(255) UNIQUE, password_hash VARCHAR(255), role ENUM('stakeholder','lead'), created_at.
- `cycles` : id PK, name VARCHAR(100), start_date DATE, end_date DATE, capacity_days DECIMAL(6,1), created_at. CHECK end_date ≥ start_date ; capacity_days > 0.
- `requests` : id PK, requester_id FK users (RESTRICT), cycle_id FK cycles NULL (RESTRICT), title VARCHAR(150), problem TEXT, goal TEXT, expected_value TEXT NULL, reach INT ≥ 1, impact DECIMAL(3,2) IN (0.25,0.5,1,2,3), desired_deadline DATE NULL, deadline_reason TEXT NULL, effort_days DECIMAL(5,1) NULL > 0, confidence TINYINT NULL IN (50,80,100), score DECIMAL(10,2) NULL, status ENUM('submitted','estimated','accepted','deferred','rejected') DEFAULT 'submitted', created_at, updated_at. CHECK (desired_deadline IS NULL OR deadline_reason IS NOT NULL). Index (status, score), (cycle_id).
- `decisions` (journal en ajout seul) : id PK, request_id FK requests (CASCADE), decided_by FK users (RESTRICT), cycle_id FK cycles NULL (SET NULL), decision ENUM('accepted','deferred','rejected'), reason TEXT, created_at.
- Le score est **stocké** (ne change qu'à l'estimation) et calculé par une seule fonction pure du service `score` (testable). `requests.cycle_id` n'est renseigné que pour les demandes acceptées.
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
**Existant (séance 1, fourni par Claude, collé par Youssef, rapporté fonctionnel par lui) :**
- `docker-compose.yml` : `db` (`mysql:8.0`, variables `MYSQL_*` avec défauts de démonstration, volume nommé `db_data`, healthcheck `mysqladmin ping -h 127.0.0.1` via CMD-SHELL, port non publié) et `backend` (build `./backend`, `PORT=5000`, `DB_HOST=db`, `DB_PORT=3306`, `DB_NAME`/`DB_USER`/`DB_PASSWORD`, port `${API_PORT:-5000}:5000`, `depends_on` db sain).
- `backend/Dockerfile` multi-étapes `node:24-slim` (`npm ci`, `npm run build`, puis `npm ci --omit=dev` et `node dist/server.js`), `backend/.dockerignore` (`node_modules`, `dist`).
- `.env.example` : `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_ROOT_PASSWORD`, `API_PORT` (valeurs de démonstration).
- Les contenus actuels peuvent avoir changé depuis : **demander les fichiers avant tout patch**.

**À faire :** service `frontend` (Nginx, `try_files` vers `index.html`, relais `/api`), `init.sql` monté dans `db`, variables `JWT_SECRET` et `JWT_EXPIRES_IN` dans `.env.example`. Vérifier depuis un clone propre, et la persistance après recréation des conteneurs.

## 11. État (2026-12-08)
**Environnement :** Windows 11 x64, Node 24.12.0, npm 11.6.2, Git 2.51.2, Docker 28.5.1, Compose v2.40.0, Angular CLI 21.2.24, `gh` installé et connecté (scope `project`). Dossier local : `C:\dev\Fair-share`. Versions backend : express 5.3.0, mysql2 3.26.1, tsx 4.23.15, typescript 7.0.2 (+ `@types/node`, `@types/express`).

**Fait :**
- Séance 0 : idée, nom, définition rédigée (parties 1 et 2), hypothèses et décisions proposées, ce fichier.
- Séance 1 (2026-12-07) : dépôt GitHub personnel privé créé et poussé ; structure de dossiers, `.gitignore`, `.gitattributes` (`* text=auto eol=lf`), `README.md` provisoire, `context.md` à la racine. Projet Kanban créé avec colonnes renommées et **14 issues** créées par script `gh` (assignées à Youssef, ajoutées au projet, champ « Target date » et colonne renseignés ; remplace les 29 issues prévues). Branche `feature/socle-backend` : socle Express (voir ci-dessous), Docker (db + backend).
- Youssef a déclaré le 2026-12-07 au soir que les issues **#1 et #3 sont terminées** (colonne ✅ Terminé). La fusion de la PR n'a pas été confirmée en toutes lettres.

**Socle backend (fichiers fournis par Claude, contenu actuel à redemander) :**
- `config/env.ts` : objet `env` (`port` défaut 5000, `db.{host,port,user,password,database}`) ; `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` obligatoires (erreur au démarrage sinon).
- `config/db.ts` : `pool` mysql2/promise (`connectionLimit` 10).
- `errors/AppError.ts` : `AppError(status, code, message, details = null)`.
- `middlewares/notFound.ts` (404 `NOT_FOUND`) et `middlewares/errorHandler.ts` (AppError → format d'erreur du §8 ; JSON invalide `entity.parse.failed` → 400 `INVALID_JSON` ; reste → 500 `INTERNAL_ERROR`).
- `routes/health.ts` : `GET /api/health` exécute `SELECT 1` puis renvoie `{ "status": "ok" }`. `app.ts` : `express.json()`, routeur monté sur `/api`, `notFound`, `errorHandler`. `server.ts` : `app.listen(env.port)`.
- Scripts npm : `dev` (`tsx watch src/server.ts`, inutilisable sans variables d'environnement : on passe par Docker), `build` (`tsc`), `start`.

**Testé :** Youssef a lancé `docker compose up --build` et rapporté « tout est bon » le 2026-12-07. Les sorties exactes (`docker compose ps`, réponse de `/api/health`) n'ont **pas** été communiquées à Claude.

**Pas encore fait :**
- **#2 Cadrage et conception** (en cours séance 2) : placer les deux fichiers de définition dans `docs/`, les aligner sur les décisions (deux rôles sans admin, 14 issues, MySQL 8.0, valeurs validées), les fusionner en un seul fichier. Critère exact de « terminé » à confirmer avec Youssef.
- **#4** `init.sql` + authentification JWT et rôles ; puis CRUD, estimation/score, décisions/capacité, Swagger, tout Angular, tests, Nginx/frontend Docker, README, capture Swagger, rapport, présentation.

**Questions ouvertes (ne pas supposer) :**
- Dépôt renommé en `nom-prenom-projet-angular` ? Nom GitHub constaté le 2026-12-07 : `Boudhir-Mohamed-Youssef-Fair-Share`. Ordre nom/prénom à valider avec le professeur.
- Professeur invité comme collaborateur ? Dépôt personnel accepté ? Sujet approuvé ? Politique sur l'assistance IA ?
- Les deux fichiers de définition sont-ils déjà dans `docs/` ?
- Date limite 2026-12-12 et une séance par jour : confirmés ?
- Références RICE, Kanban, Shape Up, ADR : à chercher et vérifier avant citation (demander à Youssef s'il veut que Claude les cherche).

## 12. Feuille de route (5 séances, une par jour du 7 au 12)
1. (07/12, fait) Dépôt, Kanban et issues, `context.md`, socle Express, compose db + backend.
2. (08/12) Cadrage #2 (définition dans `docs/`), `init.sql` + auth JWT et rôles (#4). Vérif : inscription, connexion, accès par rôle.
3. (09/12) CRUD cycles et demandes, estimation/score, décisions et capacité, Swagger. Vérif : scénario de capacité dépassée, `/api-docs` affiche les 17 routes.
4. (10/12) Socle Angular, auth, guards, intercepteurs, écrans des demandes, formulaires, validateurs, pipe, store.
5. (11/12) Écrans des cycles, tableau de bord, estimation et décision, tests, Docker frontend, clone propre, README avec capture Swagger. (12/12) Rapport PDF, présentation, marge.
- Git : branches `feature/...`, une PR par branche, commits `feat:`, `fix:`, `docs:`, `test:`, `chore:`.

## 13. Kanban (projet n° 1, propriétaire `yuuusooo`, 14 issues, responsable : Youssef)
Colonnes : 📌 Backlog, 📝 À faire, 🔄 En cours, 👀 En revue, ✅ Terminé. Champ de date : « Target date ». **Le script de création a déjà été exécuté : ne pas le relancer (doublons).**

| # | Titre | Date prévue |
|---|---|---|
| 1 | Dépôt, Kanban et structure du projet | 7 déc |
| 2 | Cadrage et conception : cahier des charges, ERD, spécification API, architecture Angular | 7 déc (reporté au 8) |
| 3 | Backend : socle Express, configuration, erreurs, route de santé, Docker (db + backend) | 7 déc |
| 4 | Base de données init.sql et authentification JWT avec rôles | 8 déc |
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

Déplacer une issue : En cours quand la branche est ouverte, En revue quand la PR est ouverte, Terminé quand elle est fusionnée. Le cartes du tableau n'affichent pas la date : la vérifier dans une vue Table.

## 14. Domaine : à maîtriser pour la soutenance
Youssef a peu d'expérience du domaine (échanges ingénieurs/managers). Le professeur, cadre senior, peut interroger le domaine. Six notions : partie prenante, estimation, capacité, score de priorité (RICE), compromis, décision tracée. Proposition en attente : fiche de synthèse en français et un scénario de démo concret (par exemple : l'équipe commerciale demande un export alors que le cycle est plein). À écrire si Youssef le demande.

## 15. Fichiers produits
`fair-share-definition-partie-1.md` (description, problématique, utilisateurs, exigences, cas d'utilisation) et `fair-share-definition-partie-2.md` (ERD en Mermaid, DDL, API, Angular, routes, feuille de route, Kanban). Rédigés avant l'admin abandonné, les 14 issues et les décisions de la séance 1 : **à mettre à jour**. Claude ne les a pas dans une nouvelle séance : Youssef doit les coller.

## 16. Pour démarrer la prochaine séance
1. Youssef colle ce fichier et la phrase d'objectif de la séance.
2. Pour **#2** : coller les deux fichiers de définition et préciser ce que « terminé » veut dire.
3. Pour **#4** : coller le contenu **actuel** de `docker-compose.yml`, `.env.example`, `backend/package.json`, `backend/src/app.ts`, `backend/src/config/env.ts`, `backend/src/config/db.ts`, `backend/src/errors/AppError.ts`, `backend/src/middlewares/errorHandler.ts`, et donner la sortie de `docker compose ps` et de `http://localhost:5000/api/health`.
4. Confirmer les questions ouvertes du §11 (renommage du dépôt, invitation du professeur, date limite).
5. Claude pose ses questions, puis attend « go » avant tout code.
6. À la fin de chaque séance, mettre à jour ce fichier (état, dernier patch appliqué, problèmes connus, prochaine séance) et le commiter (`docs:`).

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
- Risque connu : `npm ci` dans l'image avec TypeScript 7 (binaires natifs) ; si l'échec survient, adapter le Dockerfile.

### F. Ce qui n'existe pas encore
`init.sql`, authentification, CRUD, Swagger, tout le frontend Angular et son Dockerfile Nginx, les tests, le README complet, le rapport, la présentation.