# context.md — Fair Share (source de vérité)

Dernière mise à jour : 2026-12-06, fin de la séance 0 (cadrage). **Aucun code n'existe encore. Rien n'a été exécuté ni testé.**

## 0. Instructions pour Claude (à lire en premier)
- Étudiant : Youssef. Questions courtes et ciblées : répondre de façon efficace. Il corrige Claude quand c'est faux (et a souvent raison). Il préfère un code propre et minimal, sans défensif ni sur-ingénierie. Il doit comprendre et défendre chaque choix à l'oral.
- Méthode : un jalon à la fois, **un patch (`git apply`) par jalon**, une branche et une PR par fonctionnalité. Claude explique l'objectif, les fichiers touchés et les décisions clés, livre le patch, puis attend le retour de Youssef. Les correctifs sont de petits patchs successifs. Pas de fichiers entiers renvoyés.
- Un patch qui modifie un fichier existant n'est généré que sur le contenu **actuel** de ce fichier (Youssef le colle). Les créations de fichiers neufs et les fichiers binaires peuvent être copiés directement.
- Ne jamais affirmer qu'une fonctionnalité marche sans l'avoir vérifiée. Dire ce qui a été testé, où, et par qui. Claude ne peut pas toucher au dépôt, ni vérifier Docker ou le navigateur de Youssef.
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

## 6. Base de données (MySQL 8.0.16+ pour les `CHECK`) — DDL **non testé**
- `users` : id PK, name VARCHAR(100), email VARCHAR(255) UNIQUE, password_hash VARCHAR(255), role ENUM('stakeholder','lead'), created_at.
- `cycles` : id PK, name VARCHAR(100), start_date DATE, end_date DATE, capacity_days DECIMAL(6,1), created_at. CHECK end_date ≥ start_date ; capacity_days > 0.
- `requests` : id PK, requester_id FK users (RESTRICT), cycle_id FK cycles NULL (RESTRICT), title VARCHAR(150), problem TEXT, goal TEXT, expected_value TEXT NULL, reach INT ≥ 1, impact DECIMAL(3,2) IN (0.25,0.5,1,2,3), desired_deadline DATE NULL, deadline_reason TEXT NULL, effort_days DECIMAL(5,1) NULL > 0, confidence TINYINT NULL IN (50,80,100), score DECIMAL(10,2) NULL, status ENUM('submitted','estimated','accepted','deferred','rejected') DEFAULT 'submitted', created_at, updated_at. CHECK (desired_deadline IS NULL OR deadline_reason IS NOT NULL). Index (status, score), (cycle_id).
- `decisions` (journal en ajout seul) : id PK, request_id FK requests (CASCADE), decided_by FK users (RESTRICT), cycle_id FK cycles NULL (SET NULL), decision ENUM('accepted','deferred','rejected'), reason TEXT, created_at.
- Le score est **stocké** (ne change qu'à l'estimation) et calculé par une seule fonction pure du service `score` (testable). `requests.cycle_id` n'est renseigné que pour les demandes acceptées.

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

**Structure backend :** `backend/{Dockerfile, package.json, tsconfig.json, db/init.sql, src/{server.ts, app.ts, config/(env,db,swagger), routes/, controllers/, services/(dont score), repositories/, middlewares/(authenticate, authorizeRole, validate, notFound, errorHandler), validators/, errors/AppError}}`.

## 9. Frontend Angular
- Standalone partout, `@if`/`@for`, routes de features chargées à la demande. Structure : `core/` (AuthService, intercepteurs, guards, AppShell), `shared/`, `features/{auth, requests, cycles}`.
- Composants : `StatusBadge` (@Input status, pipe `statusLabel`), `CapacityBar` (@Input used, capacity), `EmptyState`, `RequestListPage`, `RequestFilterBar` (@Output filtersChange), `RequestCard` (@Input request, @Output opened), `RequestFormPage`, `RequestDetailPage` (:id), `EstimateForm` (@Input request, @Output estimated), `DecisionForm` (@Input request, cycles, @Output decided), `DecisionLog` (@Input decisions), `CycleListPage`, `CycleFormPage`, `CycleDashboardPage` (:id), `LoginPage`, `RegisterPage`.
- Services : `AuthService` (signaux currentUser, token ; calculés isLoggedIn, role), `RequestsService` et `CyclesService` (seuls à utiliser HttpClient), `RequestsStore` (signaux items, loading, error, filters + valeurs calculées).
- Validateurs personnalisés : `deadlineReasonValidator` (échéance saisie ⇒ justification ≥ 10 caractères) ; `dateRangeValidator`. Pipe personnalisé : `statusLabel`.
- Bonus : `authGuard`, `roleGuard`, `authInterceptor` (ajoute le jeton), `errorInterceptor` (401 et erreurs).
- Tests : `RequestsService` (avec `HttpTestingController`) + un composant (`RequestCard` ou `RequestFormPage`).
- Routes : `/` → `/demandes` ; `/connexion`, `/inscription` (visiteur) ; `/demandes` (connecté) ; `/demandes/nouvelle` (stakeholder) ; `/demandes/:id` (connecté) ; `/demandes/:id/modifier` (stakeholder propriétaire) ; `/cycles` (connecté) ; `/cycles/nouveau`, `/cycles/:id/modifier`, `/cycles/:id` (lead) ; `**` introuvable. Les droits côté interface sont un confort ; la sécurité est dans l'API.

## 10. Docker (plan)
Services : `db` (MySQL 8, volume nommé, healthcheck), `backend` (dépend de `db` sain), `frontend` (Nginx, `try_files` vers `index.html`, relais `/api`). Le backend joint MySQL par le nom de service `db`. `.env.example` : hôte et identifiants de la base, `JWT_SECRET`, `JWT_EXPIRES_IN`, ports. Vérifier depuis un clone propre, et la persistance après recréation des conteneurs.

## 11. État
**Fait (séance 0) :** idée choisie, nom choisi, définition rédigée (parties 1 et 2, à placer dans `docs/`), contraintes de l'énoncé récapitulées, ce fichier.
**Pas encore fait :**
- Validation des hypothèses H1–H5 et des décisions D1–D8 par Youssef.
- Versions Node, npm, Docker, Git, Angular CLI (Youssef doit lancer `node -v`, `npm -v`, `docker --version`, `docker compose version`, `git --version`, `npx @angular/cli version`).
- Création du dépôt personnel `nom-prenom-projet-angular` (commandes de structure déjà données) et du projet Kanban.
- Script des 29 issues (à fournir après validation).
- Tout le code. **Rien n'est testé.**
- Références réelles des méthodes RICE, Kanban, Shape Up, ADR (à chercher puis vérifier avant de les citer).

## 12. Feuille de route (8 séances)
1. Dépôt, Kanban et issues, `context.md`, socle Express (config, erreurs, santé, connexion MySQL), compose avec `db` et `backend`. Vérif : `docker compose up --build` démarre, la route de santé répond.
2. `init.sql`, authentification JWT et rôles, CRUD des cycles. Vérif : inscription, connexion, accès par rôle.
3. CRUD des demandes, estimation et score, décisions et règle de capacité, Swagger complet. Vérif : scénario de capacité dépassée, `/api-docs` affiche les 17 routes.
4. Socle Angular, `AuthService`, guards, intercepteurs, connexion et inscription. Vérif : connexion réelle.
5. Écrans des demandes, formulaires, validateurs, pipe, store. Vérif : création et liste.
6. Écrans des cycles, tableau de bord, estimation et décision, états vide, chargement et erreur. Vérif : scénario complet.
7. Tests unitaires, frontend Docker avec Nginx, vérification depuis un clone propre, README et capture Swagger.
8. Rapport PDF, présentation, questions-réponses, marge.
- Git : branches `feature/...`, une PR par branche, commits `feat:`, `fix:`, `docs:`, `test:`, `chore:`.

## 13. Kanban (29 issues, responsable : Youssef, dates à remplir)
Analyse : 1 cahier des charges, 2 valider hypothèses et périmètre. Maquettes : 3 maquettes basse fidélité. Conception : 4 ERD et schéma, 5 spécification API, 6 architecture Angular et routage. BDD : 7 `init.sql`. Backend : 8 socle Express, 9 auth JWT et rôles, 10 CRUD cycles, 11 CRUD demandes, 12 estimation et score, 13 décisions et règle de capacité, 14 Swagger. Frontend : 15 socle Angular, 16 auth Angular (service, guards, intercepteurs), 17 écrans demandes, 18 formulaires et validateurs, 19 pipe et store Signals, 20 écrans cycles et tableau de bord, 21 états chargement, vide et erreur. Tests : 22 test d'un service, 23 test d'un composant. Docker : 24 Dockerfiles et compose, 25 vérification clone propre. Docs : 26 README avec capture Swagger, 27 docs techniques. 28 rapport PDF. 29 présentation et questions-réponses.

## 14. Domaine : à maîtriser pour la soutenance
Youssef a peu d'expérience du domaine (échanges ingénieurs/managers). Le professeur, cadre senior, peut interroger le domaine. Six notions : partie prenante, estimation, capacité, score de priorité (RICE), compromis, décision tracée. Proposition en attente : fiche de synthèse en français et un scénario de démo concret (par exemple : l'équipe commerciale demande un export alors que le cycle est plein). À écrire si Youssef le demande.

## 15. Fichiers déjà produits
`fair-share-definition-partie-1.md` (description, problématique, utilisateurs, exigences, cas d'utilisation) et `fair-share-definition-partie-2.md` (ERD en Mermaid, DDL, API, Angular, routes, feuille de route, Kanban). À placer dans `docs/`, à fusionner en un seul fichier une fois la définition finalisée.

## 16. Pour démarrer la prochaine séance
1. Youssef colle ce fichier, la phrase d'objectif de la séance, et le contenu actuel des fichiers que le patch va modifier.
2. Il fournit : son système d'exploitation (Windows, macOS ou Linux : cela change les fins de ligne et certaines commandes), les sorties des commandes de version, son « ok » ou ses changements sur H1–H5 et D1–D8, son nombre réel de séances et la date limite, et la confirmation que le dépôt et le Kanban existent.
3. Si tout est validé, la séance 1 commence : script des 29 issues, puis premier patch (socle Express et compose avec `db` et `backend`).
4. À la fin de chaque séance, mettre à jour ce fichier (état, dernier patch appliqué, problèmes connus, prochaine séance).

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
git add -A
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

### F. Ce qui n'existe pas encore (à produire par patchs)
`.gitignore`, `.dockerignore`, `.env.example`, Dockerfiles, `docker-compose.yml`, le script des 29 issues, tout le code backend et frontend, le README, le rapport et la présentation. Séance 1 : script des issues et socle Express avec compose (`db`, `backend`).
