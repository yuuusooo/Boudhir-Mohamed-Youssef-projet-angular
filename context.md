# context.md — Fair Share (source de vérité)

Dernière mise à jour : 2026-12-11, après le patch 10a (écrans des cycles et tableau de bord) rapporté comme réussi par Youssef. #6, #7, l'authentification Angular (PR #22) et les écrans des demandes (#9, PR #23) sont fusionnés dans `main` (historique Git vu par Claude). Sur `main`, avant 10a : 8 fichiers de tests, 30 tests réussis, `npm run build` réussi (sorties communiquées par Youssef). Le patch 10a (écrans des cycles, tableau de bord) est appliqué par Youssef, qui le déclare réussi ; commit, PR et fusion de 10a ne sont pas confirmés. Reste pour l'issue #10 : estimation, décision et journal sur la page de détail d'une demande (patch 10b).

## 0. Instructions pour Claude (à lire en premier)
- Étudiant : Youssef. Questions courtes et ciblées : répondre de façon efficace. Il corrige Claude quand c'est faux (et a souvent raison). Il préfère un code propre et minimal, sans défensif ni sur-ingénierie. Il doit comprendre et défendre chaque choix à l'oral.
- Méthode : un jalon à la fois, **un patch (`git apply`) par jalon** (plusieurs patches ciblés peuvent exceptionnellement découper un même jalon), une branche et une PR par fonctionnalité. Claude explique l'objectif, les fichiers touchés et les décisions clés, livre le patch, puis attend le retour de Youssef. Les correctifs sont de petits patchs successifs. Pas de fichiers entiers renvoyés. Youssef utilise Claude Free en mode chatbot : ne pas supposer d’accès autonome au dépôt ni d’exécution locale. Fournir des patches précis et des commandes PowerShell, puis attendre les sorties réelles.
- Un patch qui modifie un fichier existant n'est généré que sur le contenu **actuel** de ce fichier (Youssef le colle ou fournit une commande qui l'affiche). Ne jamais supposer le contenu d'un fichier ni une décision non confirmée. Demander les fichiers ou les décisions manquants avant de coder. Les créations de fichiers neufs et les fichiers binaires peuvent être copiés directement.
- Ne jamais affirmer qu'une fonctionnalité marche sans l'avoir vérifiée. Distinguer explicitement les tests du sandbox de Claude et les tests exécutés par Youssef sur son Docker. Claude ne peut pas toucher directement au dépôt ni vérifier le navigateur de Youssef.
- Ne rien inventer (captures, résultats de tests, affirmations). Lister ce qui est incomplet.
- Ne pas trancher en silence une décision d'architecture : proposer des options avec une recommandation.
- Langue : conversation en français ou anglais selon Youssef. Interface de l'application et rapport en français.
- Scaffolding par commandes (`ng new`, `npm init`, `npm install`) et non par patch.

## 1. Projet
**Fair Share** : application web où des **parties prenantes** soumettent des demandes à une équipe d'ingénierie. Le **responsable ingénierie** les estime et les arbitre face à une **capacité limitée par cycle**. Chaque décision (acceptée, reportée, rejetée) est consignée avec sa raison. Règle distinctive : accepter une demande qui dépasse la capacité du cycle est refusé tant qu'une autre n'est pas reportée.
- Méthodes établies appliquées (sources à vérifier avant citation dans le README) : formulaire de demande structuré, score RICE, limites de travail en cours (Kanban), capacité fixe (Shape Up), journal de décisions inspiré des ADR.
- Positionnement honnête : ne pas prétendre inventer une méthode. Il existe des outils de priorisation commerciaux (Productboard, airfocus…).
- Projet précédent écarté : NOVA (pollution plastique). Idée fundraiser 3D abandonnée.
- Cause du choix : frictions ingénieurs/parties prenantes (demandes vagues, tout urgent, coût invisible, décisions sans trace). Constats issus de l'expérience courante, **pas d'étude citée**. Le professeur est cadre senior.

## 2. Énoncé du professeur (résumé fidèle)
- Projet individuel, **sujet unique par étudiant** (un sujet qui ne couvre pas les principes obligatoires est refusé). Sujet attendu approuvé par le professeur (Youssef pense qu'il le sera).
- **Angular obligatoire** : composants réutilisables (`@Input`/`@Output`) ; directives structurelles (`*ngIf`/`*ngFor` ou `@if`/`@for`) + au moins un pipe personnalisé ; services et injection de dépendances ; routage avec paramètres ; formulaires réactifs avec validateur personnalisé ; HttpClient avec CRUD complet ; état par services et Signals ; tests unitaires d'au moins un service et un composant. **Bonus** : guards, intercepteurs (jeton + erreurs).
- **API** : au choix (ici Node/Express). Minimum 2 entités avec CRUD complet. Swagger UI sur `/swagger` ou `/api-docs`. Chaque endpoint documenté : description, paramètres, corps, codes de réponse. **Capture de Swagger UI dans le README.**
- **Docker** : `docker compose up --build` lance tout. Dockerfile frontend multi-étapes (Node puis Nginx), Dockerfile API, `docker-compose.yml`, `.dockerignore`, `.env.example` (aucun secret dans le dépôt). README : prérequis, commande, URL (exemple : app `http://localhost:4200`, Swagger `http://localhost:5000/swagger`). **Le projet doit démarrer sur la machine du professeur**, sinon pénalité à la soutenance.
- **GitHub** : l'énoncé demande un dépôt dans l'organisation du cours (`https://github.com/Angluar-ICE4`), nommé `nom-prenom-projet-angular`, après envoi du nom d'utilisateur GitHub via Classroom et acceptation de l'invitation, professeur ajouté comme collaborateur. **Youssef travaille dans son dépôt personnel** et invitera lui-même le professeur. À confirmer avec le professeur que c'est accepté ; sinon transfert possible vers l'organisation (Settings, Transfer). Nommer dès maintenant le dépôt `nom-prenom-projet-angular`.
- Structure du dépôt : `README.md`, `docker-compose.yml`, `.env.example`, `frontend/` (+ Dockerfile), `backend/` (+ Dockerfile), `docs/`, `rapport/`, `presentation/`.
- Git : une branche par fonctionnalité, commits réguliers et clairs, Pull Requests, pas de commit massif la veille. **La régularité sur le semestre est évaluée** : ne jamais antidater ni fabriquer de commits.
- Kanban GitHub Projects : `Suivi du projet - Fair Share`, colonnes 📌 Backlog, 📝 À faire, 🔄 En cours, 👀 En revue, ✅ Terminé. Chaque tâche = une Issue (responsable, description, date limite, état).
- Livrables : dépôt complet, application via Docker, **rapport PDF**, support de présentation, **soutenance individuelle avec démonstration**.
- Évaluation : couverture des principes obligatoires, bonus, qualité du code, qualité de Swagger, conteneurisation, gestion de projet (Kanban, Issues, PR), régularité des commits, qualité du README, du rapport et de la soutenance, **maîtrise personnelle du code**. Plagiat ou code généré sans compréhension : sanction. Sources externes à citer dans le README (y compris l'assistance par IA : vérifier la politique du professeur).
- **Non précisés** : date limite exacte (Youssef dit « la semaine prochaine », soit la semaine du 7 décembre 2026), date de soutenance, langue exigée du rapport (le brief de Youssef dit français).

## 3. Contraintes de calendrier
- Youssef dispose d'environ **5 à 8 séances**. Nombre réel et date limite exacte : **à confirmer**.
- Compression si 5 séances : [1+2], [3], [4+5], [6+7], [8].

## 4. Hypothèses métier (proposées, **non encore validées**)
- H1 capacité **par cycle** (dates + capacité en jours-hommes).
- H2 **deux rôles** : `stakeholder` (partie prenante) et `lead` (responsable ingénierie).
- H3 effort en **jours-hommes**.
- H4 **inscription ouverte** avec choix du rôle (limite : pas de vérification d'identité, à mentionner dans le rapport).
- H5 score **RICE** : `score = portée × impact × (confiance/100) / effort`, arrondi à 2 décimales. Portée et impact saisis par la partie prenante, effort et confiance par le responsable. Échelles usuelles à vérifier avant citation : impact ∈ {0,25 ; 0,5 ; 1 ; 2 ; 3}, confiance ∈ {50, 80, 100}.
- Si le temps manque : retirer le facteur confiance du score.

## 5. Décisions techniques (proposées, **non encore validées**)
- D1 `mysql2`, requêtes SQL paramétrées dans une couche `repositories`, pas d'ORM.
- D2 backend en TypeScript (`tsx` en dev, `tsc` au build).
- D3 validation avec Zod.
- D4 Swagger : `swagger-jsdoc` + `swagger-ui-express`, annotations au-dessus des routes.
- D5 `bcryptjs` pour les mots de passe.
- D6 JWT d'accès seul, 1 h, en-tête `Authorization: Bearer`, stocké en `localStorage` (risque XSS à discuter dans le rapport).
- D7 Nginx sert l'application et relaie `/api` vers le backend (même origine, pas de CORS).
- D8 Angular : dernière version stable compatible avec le Node de Youssef. Tests : exécuteur par défaut du projet généré. **Versions inconnues : voir §11.**
- Docker : valeurs par défaut de démonstration dans le compose (`${VAR:-valeur}`) en plus de `cp .env.example .env` dans le README, clairement marquées « démonstration uniquement » (décision à valider).
- Ports prévus : app `http://localhost:4200`, API `http://localhost:5000`, Swagger `http://localhost:5000/api-docs`.

## 6. Base de données (MySQL 8.0.16+ pour les `CHECK`) — schéma de référence
- `users` : id PK, name VARCHAR(100), email VARCHAR(255) UNIQUE, password_hash VARCHAR(255), role ENUM('stakeholder','lead'), created_at.
- `cycles` : id PK, name VARCHAR(100), start_date DATE, end_date DATE, capacity_days DECIMAL(6,1), created_at. CHECK end_date ≥ start_date ; capacity_days > 0.
- `requests` : id PK, requester_id FK users (RESTRICT), cycle_id FK cycles NULL (RESTRICT), title VARCHAR(150), problem TEXT, goal TEXT, expected_value TEXT NULL, reach INT ≥ 1, impact DECIMAL(3,2) IN (0.25,0.5,1,2,3), desired_deadline DATE NULL, deadline_reason TEXT NULL, effort_days DECIMAL(5,1) NULL > 0, confidence TINYINT NULL IN (50,80,100), score DECIMAL(10,2) NULL, status ENUM('submitted','estimated','accepted','deferred','rejected') DEFAULT 'submitted', created_at, updated_at. CHECK (desired_deadline IS NULL OR deadline_reason IS NOT NULL). Index (status, score), (cycle_id).
- `decisions` (journal en ajout seul) : id PK, request_id FK requests (CASCADE), decided_by FK users (RESTRICT), cycle_id FK cycles NULL (SET NULL), decision ENUM('accepted','deferred','rejected'), reason TEXT, created_at.
- Le score est **stocké** (ne change qu'à l'estimation) et calculé par une seule fonction pure du service `score` (testable). `requests.cycle_id` n'est renseigné que pour les demandes acceptées.

## 7. Règles métier
**État d'implémentation au 2026-12-10 :** les règles ci-dessous relatives à l'estimation, aux décisions, à la capacité et au résumé de cycle ont été implémentées dans #6 et vérifiées par le smoke test de Youssef sur Docker (MySQL 8.0) : 59 OK, 0 FAIL. Les détails de couverture sont consignés au §11.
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

**Structure backend :** `backend/{Dockerfile, package.json, tsconfig.json, db/init.sql, src/{server.ts, app.ts, config/(env,db,swagger), routes/, controllers/, services/(dont score), repositories/, middlewares/(authenticate, authorizeRole, validate, notFound, errorHandler), validators/, errors/AppError}}`.

## 9. Frontend Angular

### Architecture cible (à compléter progressivement)
- Application standalone, composants standalone, routes de features chargées à la demande si pertinent.
- Structure prévue : `core/` (AuthService, intercepteurs, guards, AppShell), `shared/`, `features/{auth, requests, cycles}`.
- Composants fonctionnels à construire : `StatusBadge` (avec pipe `statusLabel`), `CapacityBar`, `EmptyState`, `RequestListPage`, `RequestFilterBar`, `RequestCard`, `RequestFormPage`, `RequestDetailPage` (`:id`), `EstimateForm`, `DecisionForm`, `DecisionLog`, `CycleListPage`, `CycleFormPage`, `CycleDashboardPage` (`:id`), `LoginPage`, `RegisterPage`.
- Services : `AuthService` (signaux `currentUser`, `token`, calculés `isLoggedIn`, `role`), `RequestsService` et `CyclesService` (seuls à utiliser `HttpClient`), `RequestsStore` (signaux items, loading, error, filters + valeurs calculées).
- Validateurs personnalisés : `deadlineReasonValidator` (échéance saisie ⇒ justification ≥ 10 caractères) ; `dateRangeValidator`. Pipe personnalisé : `statusLabel`.
- Bonus : `authGuard`, `roleGuard`, `authInterceptor` (ajoute le jeton), `errorInterceptor` (401 et erreurs).
- Tests exigés : au moins un service et un composant. Les tests réellement présents/validés sont listés au §11.
- Routes métier prévues : `/` ; `/connexion`, `/inscription` ; `/demandes`, `/demandes/nouvelle`, `/demandes/:id`, `/demandes/:id/modifier` ; `/cycles`, `/cycles/nouveau`, `/cycles/:id/modifier`, `/cycles/:id` ; route `**`. Les droits côté interface sont un confort ; la sécurité reste dans l'API.

### Réalisé : authentification Angular (patches a et b) — statut Git non confirmé
- Scaffold Angular identifié par Claude comme Angular 21.2, standalone, zoneless, Vitest avec globals ; le projet de base avait 2/2 tests avant les patches. Le build local et les tests rapportés par Youssef sont la référence.
- Patch (a), `8a-socle-auth.patch` : `AuthService`, deux intercepteurs, trois guards, `proxy.conf.json`, wiring d'initialisation de session, routes placeholders et tests du service/guards/intercepteurs. `app.html` et `app.css` ont été supprimés explicitement avec `git rm` lors de l'application, et `app.html` a été remplacé dans le flux par `<router-outlet />` selon les instructions du patch.
- Contrat d'auth utilisé : `/api/auth/register`, `/api/auth/login`, `/api/auth/me`. `/auth/me` renvoie l'utilisateur directement (non enveloppé dans `data`) ; les erreurs suivent `{ error: { status, code, message, details } }`.
- `AuthService` utilise les signaux `token` et `currentUser`, les valeurs calculées `isLoggedIn` et `role`, et stocke le jeton sous `fairshare.token` dans `localStorage`. `restoreSession()` appelle `/auth/me` lorsqu'un jeton existe ; un 401 invalide efface le jeton.
- `authInterceptor` ajoute `Authorization: Bearer` aux appels `/api` seulement. `errorInterceptor` normalise les erreurs ; un 401 hors `/api/auth/*` déconnecte et redirige vers `/connexion`. Les erreurs de login ne doivent pas déclencher cette redirection.
- Guards : `authGuard`, `roleGuard('lead')`, `guestGuard`. `provideAppInitializer` restaure la session avant la navigation initiale afin que les guards puissent rester synchrones.
- Proxy de développement : `/api` → `http://localhost:5000`.
- Patch (b), `8b-ecrans-auth.patch` : styles globaux initiaux, AppShell, libellés de rôles, pages réactives de connexion et inscription, test `LoginPage`, et intégration des pages dans les routes. Les routes protégées `/demandes`, `/cycles` et `/cycles/nouveau` sont placées sous le shell ; `/cycles/nouveau` est réservé au rôle lead.
- Le stockage du JWT en `localStorage` comporte un risque XSS à documenter dans le rapport. L'inscription ouverte avec choix du rôle ne vérifie pas l'identité réelle de la personne.

### Reste frontend
- Écrans des demandes (#9, PR #23) : fusionnés. Contenu vu par Claude dans le code collé par Youssef : `RequestListPage`, `RequestCard`, `RequestFilterBar`, `RequestFormPage` (création et modification), `RequestDetailPage` (lecture seule pour l'instant), `EmptyState`, `StatusBadge`, pipe `statusLabel`, `RequestsService`, `RequestsStore` (Signals), `deadlineReasonValidator`, tests de `RequestCard`, `RequestsService` et du validateur. Fonctionnement dans le navigateur non vérifié par Claude.
- Écrans des cycles (patch 10a) : liste, formulaire, tableau de bord, `CapacityBar`, `dateRangeValidator`, tests associés. Voir §11.
- À construire : `EstimateForm`, `DecisionForm` (avec affichage des suggestions de report en cas de `CAPACITY_EXCEEDED`) et `DecisionLog` sur la page de détail d'une demande (patch 10b, réservé au lead) ; tests complémentaires ; Docker/Nginx.
- Design : thème sombre actuel (commit `refonte visuelle de l'interface`). Aucune référence Awwwards choisie ni approuvée ; décision pour #10 : garder le style actuel, polish visuel à part.
- Ne pas confondre la réussite de l'authentification ou des écrans de demandes avec l'achèvement du frontend.

## 10. Docker (plan)
**État réel au 2026-12-11 :** le `docker-compose.yml` local contient `db` (`mysql:8.0`, healthcheck, `init.sql` monté), `backend` (build `./backend`, dépend de `db` sain) et un service `frontend` **de développement** (image `node:20-alpine`, `./frontend` monté sur `/app`, volume anonyme `/app/node_modules`, port 4200, commande `npm install && npm start -- --host 0.0.0.0 --proxy-config proxy.docker.conf.json`). Youssef indique que `docker compose up --build -d` démarre les trois services. Ce frontend n'est **pas** la cible de l'énoncé (Dockerfile multi-étapes Node puis Nginx) : à remplacer au jalon Docker (issue 24).
Plan cible : `db` (MySQL 8, volume nommé, healthcheck), `backend` (dépend de `db` sain), `frontend` (Nginx, `try_files` vers `index.html`, relais `/api`). Le backend joint MySQL par le nom de service `db`. `.env.example` : hôte et identifiants de la base, `JWT_SECRET`, `JWT_EXPIRES_IN`, ports. Vérifier depuis un clone propre, et la persistance après recréation des conteneurs.

## 11. État (mis à jour le 2026-12-11)

### Backend et Swagger — faits et fusionnés
- Séances 0 à 2 terminées et fusionnées (PR #15, #16, #17, #18, selon l'état communiqué dans la conversation du 2026-12-10).
- #5 (CRUD cycles et demandes) : terminé, testé sur Docker ; PR #19 indiquée comme fusionnée.
- #6 — estimation, décisions et capacité : implémenté, commitée, poussée et fusionnée dans `main`. Vérification locale Docker de Youssef : patch estimation 16 OK / 0 FAIL ; smoke test final 59 OK / 0 FAIL sur MySQL 8.0. Couverture : estimation et score RICE, droits, transitions, décisions, journal, capacité, suggestions, résumé, validations et cas décimaux.
- #7 — Swagger : implémentée, testée, poussée et fusionnée dans `main` via PR #21. L'issue #7 a été marquée terminée. Vérification locale de Youssef : 63 OK / 0 FAIL. Swagger UI : `http://localhost:5000/api-docs`, JSON OpenAPI : `/api-docs.json`. La documentation couvre les 17 routes API et la route santé.
- Historique Git confirmé le 2026-12-10 : `origin/main` a été fetché et montrait `daa2243 Merge pull request #21 from yuuusooo/feature/swagger`. Le `main` local a été fast-forwardé sur ce commit, puis le commit `b0c4ea9 doc: context update` a été cherry-pické depuis la branche `feature/swagger` pour préserver la mise à jour du contexte. À ce moment-là, `main` était propre et en avance d'un commit sur `origin/main`; Youssef a ensuite indiqué que le contexte était prêt pour la suite, mais la sortie de `git push origin main` n'a pas été fournie ici. Vérifier le push avant de considérer le commit de contexte publié.

### Frontend — authentification Angular et #9
- Scaffold frontend existant : Angular 21.2 (selon les informations de patch), standalone, zoneless, Vitest avec globals. Ne pas réécrire la version Angular en supposant Angular 17 : le scaffold réel est plus récent que la version indicative du brief ; respecter le `package.json` et la CLI du dépôt.
- Patch (a) `8a-socle-auth.patch` appliqué localement. Youssef a exécuté `npx ng test --no-watch` : **20 tests réussis sur 20**, 4 fichiers de tests (AuthService 6, App 1, guards 7, intercepteurs 6). `npm run build` : **réussi**, sortie dans `frontend/dist/frontend`. Ces vérifications ont été faites sur la machine de Youssef.
- Patch (b) `8b-ecrans-auth.patch` : Claude a explicitement omis les tests sandbox à la demande de Youssef. Patch fourni pour les styles globaux initiaux, AppShell, rôles, pages login/register, routes et test de LoginPage. Youssef a indiqué être entré dans l'application après application du patch et a demandé si tout était bon. Cela confirme un essai manuel positif du parcours d'accès, mais **aucune sortie de `ng test` ou `npm run build` après patch (b) n'a encore été communiquée**.
- Le 2026-12-11, Youssef a indiqué avoir poussé, créé la PR et l’avoir acceptée (fusionnée) pour **#9 = écrans des demandes, formulaires, validateurs, pipe, store Signals** (capture de la carte fournie). Non communiqués : numéro de PR, hash du merge, ce qui a été implémenté exactement dans #9, sorties de `ng test`/`npm run build`, et si l’auth (patches a/b) était déjà fusionnée ou incluse dans cette PR (issue d’auth non identifiée). Ne pas décrire le contenu de #9 sans que Youssef le confirme.
- La vérification du parcours complet avec backend réel dépend de Docker backend actif et du proxy Angular. Le succès manuel rapporté par Youssef indique que l'accès a fonctionné dans son environnement, mais ne constitue pas une validation exhaustive de tous les cas de la checklist.

### Frontend — issue #10, patch 10a (écrans des cycles)
- Patch `10a-ecrans-cycles.patch` fourni par Claude (testé par Claude uniquement avec `git apply --check` sur une copie propre de `app.routes.ts` ; aucun `ng test` ni `ng build` exécuté par Claude).
- Fichiers créés : `shared/cycle.model.ts`, `shared/capacity-bar.ts` (+ spec), `features/cycles/{cycles.service, cycle.validators, cycle-list.page, cycle-form.page, cycle-dashboard.page}` (+ specs du service et du validateur). Fichier modifié : `app.routes.ts` (4 routes cycles à la place des placeholders ; `PlaceholderPage` reste utilisé pour `**`).
- Décisions : `/cycles` lisible par tous ; `/cycles/nouveau`, `/cycles/:id/modifier` et `/cycles/:id` (tableau de bord) réservés au lead (`/summary` est lead-only côté API) ; liste chargée en une page de 100 cycles, sans pager ; un seul `ng-template` pour les tableaux des demandes acceptées et de la file d'attente ; effort et score affichés `—` quand ils sont nuls.
- Résultat rapporté par Youssef : succès. Vérification faite par un script PowerShell `seed-fair-share.ps1`, écrit avec ChatGPT, qui crée via l'API backend 5 comptes (1 lead, 4 stakeholders), 3 cycles, 12 demandes, 8 estimations et 8 décisions. Statuts attendus par le script : submitted 2, estimated 2, accepted 4, deferred 2, rejected 2 ; capacité utilisée attendue : cycle 1 12/16, cycle 2 10/18, cycle 3 8/14. Le script alimente l'API ; il ne teste pas les composants Angular.
- Non communiqués : sorties de `npx ng test --no-watch` et de `npm run build` après 10a (attendu : 30 tests existants + 9 nouveaux), détail des vérifications manuelles dans le navigateur, numéro de PR. Mot de passe du script de seed : jeu de données de test, ne pas le consigner ici. Le script de seed est un fichier de travail : ne pas le commiter sans décision explicite.
- Branche prévue : `feature/ecrans-cycles`, commit `feat:` puis commit `docs: context update`. Commit/PR/fusion : non confirmés.

### Docker local — frontend de développement (2026-12-11)
- Cause de l'échec initial : Docker Desktop n'était pas démarré (`dockerDesktopLinuxEngine` introuvable) et le compose contenait des noms d'image erronés (`backend/mysql:8.0`, `frontend/node:20-alpine`). Corrigé par Youssef : `mysql:8.0` et `node:20-alpine`.
- Fichier ajouté : `proxy.docker.conf.json` dans `frontend/` (emplacement non confirmé) : `/api` → `http://backend:5000`, `secure: false`. `proxy.conf.json` (→ `http://localhost:5000`) reste pour le développement hors Docker.
- Rapporté par Youssef : `docker compose up --build -d` démarre frontend, backend et db. **Non vérifié** : réponse de l'application sur `http://localhost:4200`, appel `/api` via le proxy depuis le navigateur, sortie de `docker compose ps` et des journaux.
- Ces changements (`docker-compose.yml`, `proxy.docker.conf.json`) ne sont pas commités à ce stade : branche, commit et PR non confirmés. Pas de `.env.example` ni de `.dockerignore` confirmés pour le frontend.

### Patches et fichiers temporaires
- Patches fournis : `8a-socle-auth.patch` et `8b-ecrans-auth.patch`. Si la fusion est confirmée (auth et #9) et que `main` a été vérifié après `git pull`, les fichiers `.patch` peuvent être supprimés : les changements sont conservés dans l'historique Git. Tant que ce n'est pas confirmé, les garder comme sauvegarde.
- Ne pas ajouter les fichiers `.patch` aux commits applicatifs. Continuer à ajouter explicitement les chemins concernés plutôt que `git add -A` si des fichiers sans rapport sont présents.

### État Git et prochaine action
- Historique vu le 2026-12-11 (`git log --oneline -8`, `main...origin/main` sans écart) : `1715ba3 docs: context update`, `9967036 Merge pull request #23 from yuuusooo/feature/ecrans-demandes`, `874dd3c style: refonte visuelle de l'interface`, `2b1df85 Merge pull request #22 from yuuusooo/feature/frontend-socle`, `a63565f` (écrans de connexion et inscription), `66aa4d4` (AuthService, guards, intercepteurs), `9844a22` (initialise le frontend Angular 21), `b0c4ea9 doc: context update`. Le commit de contexte `b0c4ea9` est donc publié.
- Modifications locales non commitées au moment de ce relevé : `docker-compose.yml`, `frontend/proxy.docker.conf.json` (nouveau), `context.md`, `frontend/package-lock.json` (bruit npm du conteneur Docker, à restaurer avec `git restore`, jamais à commiter). Procédure proposée : branche `chore/docker-frontend-dev` et PR ; statut non confirmé.
- Suite : commit et PR de 10a, puis patch 10b (estimation, décision, journal sur la page de détail d'une demande), puis états loading/empty/error à vérifier, tests complémentaires, Docker/Nginx, README, rapport. Vérifier que la carte #10 passe en 🔄 En cours puis ✅ Terminé dans le Kanban.

### À ne pas présenter comme confirmés
- Commit, PR et fusion du patch 10a ; sorties de `ng test` et `npm run build` après 10a.
- Fonctionnement de chaque écran dans le navigateur (le succès de 10a est rapporté par Youssef, sans détail).
- Estimation, décision et journal côté interface (patch 10b non écrit), états loading/empty/error complets, tests complets du frontend.
- Référence Awwwards approuvée ou design final inspiré d'un site primé.
- Docker/Nginx frontend (le service actuel est un serveur de développement `ng serve`), démarrage complet depuis un clone propre, README final avec capture, rapport PDF ou présentation.
- Que le frontend dans Docker fonctionne dans le navigateur (seul le démarrage des conteneurs est rapporté).
- Commit/PR des modifications `docker-compose.yml` et `proxy.docker.conf.json`.

## 12. Feuille de route (8 séances)
**Progression réelle au 2026-12-11 :** séances 0 à 2 terminées ; #5, #6, #7 fusionnés ; socle Angular et authentification (PR #22) et écrans des demandes (#9, PR #23) fusionnés, `main` à 30 tests réussis et build réussi ; patch 10a (écrans des cycles et tableau de bord) appliqué et déclaré réussi par Youssef, commit/PR à faire. Reste : patch 10b (estimation, décision, journal), états, tests complémentaires, Docker frontend. Le plan initial ci-dessous reste une cible, pas un relevé d'avancement.
1. Dépôt, Kanban et issues, `context.md`, socle Express (config, erreurs, santé, connexion MySQL), compose avec `db` et `backend`. Vérif : `docker compose up --build` démarre, la route de santé répond.
2. `init.sql`, authentification JWT et rôles, CRUD des cycles. Vérif : inscription, connexion, accès par rôle.
3. CRUD des demandes, estimation et score, décisions et règle de capacité, Swagger complet. Vérif : scénario de capacité dépassée, `/api-docs` affiche les 17 routes.
4. Socle Angular, `AuthService`, guards, intercepteurs, connexion et inscription : patches (a)/(b) appliqués ; 20/20 tests et build vérifiés après (a), essai manuel positif après (b) ; statut Git à confirmer.
5. Écrans des demandes, formulaires, validateurs, pipe, store (#9) : fusionné (PR #23).
6. Écrans des cycles et tableau de bord (patch 10a) : appliqué, succès rapporté par Youssef, commit/PR à faire. Estimation, décision et journal (patch 10b), états vide, chargement et erreur : à faire.
7. (Frontend en conteneur de développement déjà démarré localement le 2026-12-11, version Nginx multi-étapes à faire.) Tests unitaires, frontend Docker avec Nginx, vérification depuis un clone propre, README et capture Swagger.
8. Rapport PDF, présentation, questions-réponses, marge.
- Git : branches `feature/...`, une PR par branche, commits `feat:`, `fix:`, `docs:`, `test:`, `chore:`.

## 13. Kanban (29 issues, responsable : Youssef, dates à remplir)
Analyse : 1 cahier des charges, 2 valider hypothèses et périmètre. Maquettes : 3 maquettes basse fidélité. Conception : 4 ERD et schéma, 5 spécification API, 6 architecture Angular et routage. BDD : 7 `init.sql`. Backend : 8 socle Express, 9 auth JWT et rôles, 10 CRUD cycles, 11 CRUD demandes, 12 estimation et score, 13 décisions et règle de capacité, 14 Swagger. Frontend : 15 socle Angular, 16 auth Angular (service, guards, intercepteurs), 17 écrans demandes, 18 formulaires et validateurs, 19 pipe et store Signals, 20 écrans cycles et tableau de bord, 21 états chargement, vide et erreur. Tests : 22 test d'un service, 23 test d'un composant. Docker : 24 Dockerfiles et compose, 25 vérification clone propre. Docs : 26 README avec capture Swagger, 27 docs techniques. 28 rapport PDF. 29 présentation et questions-réponses.

## 14. Domaine : à maîtriser pour la soutenance
Youssef a peu d'expérience du domaine (échanges ingénieurs/managers). Le professeur, cadre senior, peut interroger le domaine. Six notions : partie prenante, estimation, capacité, score de priorité (RICE), compromis, décision tracée. Proposition en attente : fiche de synthèse en français et un scénario de démo concret (par exemple : l'équipe commerciale demande un export alors que le cycle est plein). À écrire si Youssef le demande.

## 15. Fichiers déjà produits
`fair-share-definition-partie-1.md` (description, problématique, utilisateurs, exigences, cas d'utilisation) et `fair-share-definition-partie-2.md` (ERD en Mermaid, DDL, API, Angular, routes, feuille de route, Kanban). À placer dans `docs/`, à fusionner en un seul fichier une fois la définition finalisée.

## 16. Pour démarrer la prochaine séance
1. Youssef colle ce fichier et précise l’objectif immédiat.
2. Pour le design frontend, le skill Claude `fair-share-awwwards-frontend` a été créé et son ZIP corrigé pour placer `SKILL.md` à la racine ; l’installation effective du skill dans Claude n’est pas encore confirmée. Une fois disponible, il doit proposer trois références Awwwards vérifiables, recommander une direction et attendre l’approbation de Youssef avant tout codage visuel. Aucune référence n’est encore approuvée.
3. Pour chaque patch, inspecter le contenu actuel de tous les fichiers existants concernés. Si un fichier ou une décision manque, demander explicitement ce qu’il faut au lieu de supposer.
4. Vérifier l’état Git et confirmer que la branche de fonctionnalité part de `main` à jour après la fusion du jalon précédent.
5. À la fin de chaque jalon, mettre à jour ce fichier avec l’état, les patches appliqués, les résultats réellement observés, le commit/PR/merge (uniquement s’ils sont confirmés), les problèmes connus et la prochaine étape.

## 17. Annexe : commandes et procédures
Aucune de ces commandes n'a été exécutée par Claude : elles sont à lancer par Youssef, qui rapporte les erreurs exactes.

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

### B. Initialiser le dépôt (dépôt personnel)
```
mkdir nom-prenom-projet-angular && cd nom-prenom-projet-angular
git init -b main
mkdir frontend backend docs rapport presentation
touch frontend/.gitkeep backend/.gitkeep docs/.gitkeep rapport/.gitkeep presentation/.gitkeep
touch README.md docker-compose.yml .env.example .gitignore
```
Placer `context.md` à la racine et les deux fichiers de définition dans `docs/`, puis :
```
git add .
git commit -m "chore: initialise la structure du dépôt"
gh auth login
gh repo create nom-prenom-projet-angular --private --source=. --push
```
- Sans `gh` : créer le dépôt vide sur github.com, puis `git remote add origin <url>` et `git push -u origin main`.
- Ajouter le professeur : GitHub, Settings, Collaborators, Add people (fait par Youssef).
- Le contenu de `.gitignore` (au minimum `.env`, `node_modules`, `dist`) viendra avec le premier patch. Ne jamais commiter `.env`.

### C. Kanban (GitHub Projects)
1. Dans le dépôt : onglet Projects, New project, modèle Board, nom `Suivi du projet - Fair Share`.
2. Champ Status : renommer et ordonner les colonnes `📌 Backlog`, `📝 À faire`, `🔄 En cours`, `👀 En revue`, `✅ Terminé`.
3. Ajouter un champ `Deadline` de type Date.
4. Lier le projet au dépôt.
5. Les 29 issues (§13) seront créées par un script `gh issue create` fourni à la séance 1. La date limite se renseigne dans le champ `Deadline` du projet. Il faut ensuite ajouter les issues au projet et les placer dans les colonnes.
- Déplacer une issue : Backlog ou À faire, puis En cours quand la branche est ouverte, En revue quand la PR est ouverte, Terminé quand elle est fusionnée.

### D. Workflow d'un jalon (branche, patch, PR)
```
git checkout main && git pull
git checkout -b feature/nom-de-la-fonctionnalite
git apply --check mon.patch     # essai à blanc : ne modifie rien
git apply mon.patch             # sous Windows, ajouter --whitespace=fix si nécessaire
git diff                        # relire les changements
# lancer les tests ou l'application, noter le résultat
# Ajouter explicitement les fichiers du jalon ; éviter git add -A si des fichiers sans rapport sont modifiés/supprimés.
git add backend
git commit -m "feat: description claire"
git push -u origin feature/nom-de-la-fonctionnalite
gh pr create --fill             # ou ouvrir la PR sur github.com
```
Après revue et fusion de la PR sur GitHub : `git checkout main && git pull`. Messages de commit : `feat:`, `fix:`, `docs:`, `test:`, `chore:`. Éviter `git am` : les commits doivent être ceux de Youssef. Un patch qui échoue à `--check` : renvoyer l'erreur exacte à Claude et coller le fichier concerné.

### E. Docker : commandes et vérifications
```
docker compose up --build      # démarre tout
docker compose ps              # état des conteneurs
docker compose logs -f backend # journaux du backend
docker compose down            # arrête, conserve les données
docker compose down -v         # arrête ET supprime le volume MySQL
```
- Test de persistance : insérer une donnée, `docker compose down`, `docker compose up`, vérifier qu'elle est toujours là.
- Test de démarrage à froid : cloner le dépôt dans un autre dossier et lancer `docker compose up --build` sans `.env`.
- URL : application `http://localhost:4200`, API `http://localhost:5000`, Swagger `http://localhost:5000/api-docs`.

### F. État des livrables
Le socle backend, la base, Docker backend, les CRUD, l'estimation, les décisions et la règle de capacité existent ; Swagger (#7) est documenté et fusionné. Le socle Angular et l'authentification (patches a/b) existent ; le patch (a) est vérifié 20/20 + build, et le parcours login a été essayé avec succès après (b). #9 (écrans des demandes, formulaires, validateurs, pipe, store Signals) est fusionné selon Youssef, sans détail ni résultats de tests communiqués. Les écrans CRUD demandes/cycles, les composants métier, validateurs, pipe, store Signals, tests complémentaires, Docker/Nginx frontend, clone propre, README final, rapport et présentation restent à faire ou vérifier. Docker : db, backend et un frontend de développement démarrent localement avec `docker compose up --build -d` (selon Youssef, non commité) ; le frontend Nginx multi-étapes reste à faire. Ne pas reprendre les anciennes instructions de « séance 1 » comme si le projet n'avait pas commencé.
