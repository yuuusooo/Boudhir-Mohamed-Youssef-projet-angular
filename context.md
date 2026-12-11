# context.md — Fair Share (source de vérité)

Dernière mise à jour : 2026-12-11, après la fusion de la PR #27 (frontend Docker avec Nginx) et la clôture de l'issue #12.

---

## 0. Instructions pour Claude — à lire en premier

- Étudiant : Youssef.
- Réponses courtes, ciblées et efficaces. Pas de répétitions ni de détours.
- Préférer du code propre, minimal et compréhensible. Éviter la sur-ingénierie.
- Youssef doit comprendre et pouvoir défendre chaque choix à l'oral.
- Travailler un jalon à la fois, avec un patch `git apply` par jalon. Plusieurs patches ciblés peuvent exceptionnellement découper un jalon.
- Une branche et une PR par fonctionnalité.
- Expliquer l'objectif, les fichiers touchés et les décisions importantes avant de fournir un patch. Attendre le retour de Youssef avant de poursuivre.
- Les correctifs doivent être petits et ciblés.
- Youssef utilise Claude Free en mode chatbot : ne pas supposer d'accès autonome au dépôt ni d'exécution locale.
- Fournir des patches précis et des commandes PowerShell, puis attendre les sorties réelles.
- Pour modifier un fichier existant, demander son contenu actuel avant de générer le patch. Ne jamais supposer son contenu.
- Ne jamais inventer une décision d'architecture ou un résultat de test.
- Ne jamais affirmer qu'une fonctionnalité fonctionne sans vérification. Distinguer les vérifications locales de Youssef des vérifications éventuelles de Claude.
- Ne pas renvoyer des fichiers entiers lorsqu'un patch ciblé suffit, sauf demande explicite.
- Ne pas utiliser `touch` sous Windows : utiliser `New-Item`.
- Les patches sont placés dans `C:\dev\patches\`, hors du dépôt.
- Application habituelle : `git apply --ignore-whitespace`.
- Ne pas commiter des fichiers temporaires, scripts de seed ou patches sans décision explicite.
- Ajouter explicitement les fichiers concernés avec `git add`, éviter `git add .` et `git add -A` si des fichiers sans rapport sont présents.
- Langue de conversation : français ou anglais selon Youssef. Interface et rapport : français.

---

## 1. Projet

**Fair Share** est une application web de gestion et d'arbitrage des demandes d'ingénierie.

Les parties prenantes soumettent des demandes à une équipe d'ingénierie. Le responsable ingénierie les estime et les arbitre en tenant compte de la capacité limitée de chaque cycle.

Chaque décision (acceptée, reportée ou rejetée) est enregistrée avec sa justification.

Règle distinctive : une demande ne peut pas être acceptée si elle dépasse la capacité disponible du cycle. Il faut d'abord libérer suffisamment de capacité, par exemple en reportant une autre demande.

Méthodes utilisées :
- Formulaire structuré pour les demandes.
- Score RICE pour aider à la priorisation.
- Limites de travail en cours inspirées de Kanban.
- Capacité fixe par cycle, inspirée de Shape Up.
- Journal des décisions inspiré des ADR.

Positionnement honnête :
- Fair Share combine des pratiques existantes ; il ne prétend pas inventer une nouvelle méthode.
- Des outils commerciaux de priorisation existent, comme Productboard et airfocus.
- La problématique vient de frictions courantes entre ingénieurs et parties prenantes : demandes vagues, urgences concurrentes, coût invisible et décisions sans historique.
- Ces constats sont issus de l'expérience courante, pas d'une étude formelle citée.
- Le professeur est un cadre senior.

Projet précédent écarté : NOVA (pollution plastique). Idée de fundraiser 3D abandonnée.

---

## 2. Énoncé du professeur

Projet individuel, sujet unique par étudiant.

### Angular obligatoire
- Composants réutilisables avec `@Input` / `@Output`.
- Directives structurelles (`*ngIf` / `*ngFor` ou `@if` / `@for`).
- Au moins un pipe personnalisé.
- Services et injection de dépendances.
- Routage avec paramètres.
- Formulaires réactifs et validateur personnalisé.
- HttpClient avec CRUD complet.
- État géré par services et Signals.
- Tests unitaires d'au moins un service et un composant.

Bonus :
- Guards.
- Intercepteurs pour le jeton et les erreurs.

### API
- Node/Express choisi.
- Au moins deux entités avec CRUD complet.
- Swagger UI à `/swagger` ou `/api-docs`.
- Chaque endpoint documenté : description, paramètres, corps et codes de réponse.
- Capture de Swagger UI dans le README.

### Docker
- `docker compose up --build` doit lancer toute l'application.
- Dockerfile frontend multi-étapes : Node puis Nginx.
- Dockerfile API.
- `docker-compose.yml`.
- `.dockerignore`.
- `.env.example`, aucun secret réel dans le dépôt.
- README : prérequis, commande de démarrage et URLs.
- Le projet doit démarrer sur la machine du professeur.

### GitHub
- L'énoncé demande un dépôt dans l'organisation du cours : `https://github.com/Angluar-ICE4`.
- Nom attendu : `nom-prenom-projet-angular`.
- Professeur ajouté comme collaborateur.
- Youssef travaille actuellement dans son dépôt personnel : `yuuusooo/Boudhir-Mohamed-Youssef-projet-angular`.
- Il faut confirmer avec le professeur que le dépôt personnel est accepté. Sinon, transfert possible vers l'organisation.

### Livrables
- Dépôt complet.
- Application exécutable avec Docker.
- README.
- Rapport PDF.
- Support de présentation.
- Soutenance individuelle avec démonstration.

### Évaluation
- Respect des principes obligatoires.
- Bonus.
- Qualité du code.
- Qualité de Swagger.
- Conteneurisation.
- Gestion de projet (Kanban, Issues, PR).
- Régularité des commits.
- README, rapport et soutenance.
- Maîtrise personnelle du code.

Ne jamais fabriquer de commits ni antidater des changements. Citer les sources externes et vérifier la politique du professeur concernant l'assistance par IA.

Date limite exacte, date de soutenance et langue obligatoire du rapport : à confirmer. Le rapport est prévu en français.

---

## 3. Contraintes de calendrier

Youssef avait estimé disposer d'environ 5 à 8 séances. Le nombre réel et la date limite exacte sont à confirmer.

La priorité est de terminer le périmètre existant, sans ajouter de fonctionnalités secondaires.

---

## 4. Hypothèses métier

Les hypothèses suivantes ont été retenues dans l'implémentation :

- Capacité par cycle, exprimée en jours-hommes.
- Deux rôles : `stakeholder` et `lead`.
- Inscription ouverte avec choix du rôle.
- Le système ne vérifie pas l'identité réelle de la personne qui choisit son rôle. Cette limite devra être mentionnée dans le rapport.
- Score RICE :
  `score = reach × impact × (confidence / 100) / effort`
- Résultat arrondi à deux décimales.
- Reach et Impact renseignés par le Stakeholder.
- Effort et Confidence renseignés par le Lead.

Échelles :
- Impact : 0.25, 0.5, 1, 2 ou 3.
- Confidence : 50, 80 ou 100.

---

## 5. Décisions techniques

### Backend
- TypeScript.
- Express 5.
- `mysql2`, requêtes SQL paramétrées dans une couche `repositories`, sans ORM.
- Zod pour la validation.
- `swagger-jsdoc` et `swagger-ui-express`.
- `bcryptjs` pour les mots de passe.
- JWT HS256, durée par défaut d'une heure.
- Authentification via `Authorization: Bearer`.
- JWT stocké dans `localStorage` côté frontend.

### Frontend
- Angular 21.2, standalone.
- Zoneless.
- Vitest avec globals.
- Signals pour l'état applicatif.
- HttpClient utilisé via les services métier.

Respecter les versions réellement présentes dans `package.json` et le lockfile. Ne pas supposer une ancienne version d'Angular.

### Docker
- MySQL 8.0.
- Backend connecté à MySQL via le nom de service `db`.
- Frontend compilé avec Node puis servi par Nginx.
- Nginx gère le fallback SPA et relaie les requêtes vers le backend.
- Ports :
  - Application : `http://localhost:4200`
  - API : `http://localhost:5000`
  - Swagger : `http://localhost:5000/api-docs`

Valeurs par défaut de démonstration dans Docker Compose : à documenter clairement. Aucun secret réel dans Git.

Risques à documenter :
- JWT dans `localStorage` : exposition possible en cas de XSS.
- Inscription ouverte avec choix du rôle : absence de vérification d'identité.

---

## 6. Base de données

MySQL 8.0.

### `users`
- `id` PK
- `name` VARCHAR(100)
- `email` VARCHAR(255), UNIQUE
- `password_hash` VARCHAR(255)
- `role` ENUM('stakeholder','lead')
- `created_at`

### `cycles`
- `id` PK
- `name` VARCHAR(100)
- `start_date` DATE
- `end_date` DATE
- `capacity_days` DECIMAL(6,1)
- `created_at`

Contraintes :
- Date de fin supérieure ou égale à la date de début.
- Capacité strictement positive.

### `requests`
- `id` PK
- `requester_id` FK vers users
- `cycle_id` FK vers cycles, nullable
- `title` VARCHAR(150)
- `problem` TEXT
- `goal` TEXT
- `expected_value` TEXT nullable
- `reach` INT
- `impact` DECIMAL(3,2)
- `desired_deadline` DATE nullable
- `deadline_reason` TEXT nullable
- `effort_days` DECIMAL(5,1) nullable
- `confidence` TINYINT nullable
- `score` DECIMAL(10,2) nullable
- `status` ENUM('submitted','estimated','accepted','deferred','rejected')
- `created_at`
- `updated_at`

Contraintes :
- Reach >= 1.
- Impact ∈ {0.25, 0.5, 1, 2, 3}.
- Effort > 0 lorsqu'il est renseigné.
- Confidence ∈ {50, 80, 100}.
- Si une échéance est renseignée, sa justification est obligatoire.
- `cycle_id` n'est renseigné que pour les demandes acceptées.

### `decisions`
Journal de décisions en ajout seul :
- `id` PK
- `request_id` FK vers requests, CASCADE
- `decided_by` FK vers users, RESTRICT
- `cycle_id` FK vers cycles, SET NULL
- `decision` ENUM('accepted','deferred','rejected')
- `reason` TEXT
- `created_at`

Le score est stocké et ne change qu'à l'estimation. Il est calculé par une fonction pure unique dans le service de score.

---

## 7. Règles métier

Les règles backend d'estimation, de décision et de capacité ont été implémentées dans le jalon backend correspondant.

Vérifications rapportées par Youssef :
- Patch estimation : 16 OK / 0 FAIL.
- Smoke test final : 59 OK / 0 FAIL sur Docker avec MySQL 8.0.

### Cycle de vie d'une demande

| Statut actuel | Actions possibles |
|---|---|
| `submitted` | Modifier ou supprimer par le demandeur ; estimer ; reporter ; rejeter |
| `estimated` | Ré-estimer ; accepter ; reporter ; rejeter |
| `accepted` | Reporter, ce qui libère la capacité |
| `deferred` | Ré-estimer ; accepter ; rejeter |
| `rejected` | Terminal |

Accepter exige :
- Effort renseigné.
- Confidence renseignée.
- `cycleId` fourni.
- Capacité suffisante.

### Capacité

Capacité utilisée = somme des `effort_days` des demandes acceptées du cycle.

Acceptation permise si :

`utilisée + effort <= capacity_days`

Sinon :
- Erreur HTTP 409.
- Code `CAPACITY_EXCEEDED`.
- Suggestions de demandes acceptées de score inférieur à reporter, selon une heuristique gloutonne.

L'acceptation est protégée par une transaction et un `SELECT ... FOR UPDATE` sur le cycle.

Autres règles :
- Impossible de baisser la capacité sous la capacité déjà utilisée.
- Impossible de supprimer un cycle contenant des demandes acceptées.

---

## 8. API

Base : `/api`.

Format d'erreur :

`{ "error": { "status", "code", "message", "details" } }`

Listes paginées :
`?page&limit`, réponse `{ data, page, limit, total }`.

Codes généraux :
- ID non entier : 400.
- Ressource absente : 404.
- Non connecté : 401.
- Mauvais rôle ou propriété : 403.

### Routes

| Méthode | Chemin | Accès |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| GET | `/auth/me` | Connecté |
| GET | `/cycles` | Connecté |
| GET | `/cycles/:id` | Connecté |
| GET | `/cycles/:id/summary` | Lead |
| POST | `/cycles` | Lead |
| PUT | `/cycles/:id` | Lead |
| DELETE | `/cycles/:id` | Lead |
| GET | `/requests` | Connecté ; stakeholder : les siennes |
| GET | `/requests/:id` | Connecté ; stakeholder : la sienne |
| POST | `/requests` | Stakeholder |
| PUT | `/requests/:id` | Demandeur, si `submitted` |
| DELETE | `/requests/:id` | Demandeur, si `submitted` |
| PATCH | `/requests/:id/estimate` | Lead |
| GET | `/requests/:id/decisions` | Connecté |
| POST | `/requests/:id/decisions` | Lead |

### Résumé de cycle

`/cycles/:id/summary` fournit :
- Capacité utilisée et restante.
- Demandes acceptées.
- File d'attente des demandes estimées ou reportées, triées par score décroissant.

### Validation Zod

- Inscription : nom 2–100 caractères, email valide, mot de passe >= 8, rôle valide.
- Cycle : nom, dates valides, fin >= début, capacité > 0.
- Demande : titre 3–150 caractères, problème et objectif >= 10 caractères, reach entier >= 1, impact dans l'échelle.
- Justification >= 10 caractères obligatoire si échéance.
- Estimation : effort > 0, confidence dans l'échelle.
- Décision : valeur dans l'enum, raison >= 10 caractères, `cycleId` obligatoire si acceptée.

### Swagger

- UI : `http://localhost:5000/api-docs`
- JSON : `http://localhost:5000/api-docs.json`
- 17 routes API et route santé documentées.
- Swagger est intégré au backend et accessible à travers Nginx depuis le frontend Docker.

---

## 9. Frontend Angular

### Architecture

Application standalone.

Structure générale :
- `core/` : authentification, guards, intercepteurs, shell.
- `shared/` : modèles et composants réutilisables.
- `features/auth`
- `features/requests`
- `features/cycles`

Composants métier :
- `StatusBadge`
- `CapacityBar`
- `EmptyState`
- `RequestListPage`
- `RequestFilterBar`
- `RequestCard`
- `RequestFormPage`
- `RequestDetailPage`
- `EstimateForm`
- `DecisionForm`
- `DecisionLog`
- `CycleListPage`
- `CycleFormPage`
- `CycleDashboardPage`
- `LoginPage`
- `RegisterPage`

Services :
- `AuthService`
- `RequestsService`
- `CyclesService`
- `RequestsStore`

Validateurs :
- `deadlineReasonValidator`
- `dateRangeValidator`

Pipe personnalisé :
- `statusLabel`

### Authentification Angular — PR #22 fusionnée

Fonctionnalités :
- AuthService avec Signals : `token`, `currentUser`, `isLoggedIn`, `role`.
- Jeton stocké sous `fairshare.token` dans `localStorage`.
- Restauration de session avec `/api/auth/me`.
- `authInterceptor` ajoute le Bearer token aux requêtes `/api`.
- `errorInterceptor` normalise les erreurs et gère les 401.
- Guards : `authGuard`, `roleGuard('lead')`, `guestGuard`.
- `provideAppInitializer` restaure la session avant la navigation.
- Pages de connexion et d'inscription.
- AppShell.
- Proxy de développement : `/api` vers `http://localhost:5000`.

Tests rapportés après le patch du socle :
- 20/20 tests réussis.
- `npm run build` réussi.

Après les écrans de connexion/inscription :
- Youssef a rapporté un essai manuel positif.
- Aucun résultat complet de tests/build après cette étape n'a été communiqué à ce moment-là.

### Écrans des demandes — PR #23 fusionnée

Contenu rapporté :
- `RequestListPage`
- `RequestCard`
- `RequestFilterBar`
- `RequestFormPage` : création et modification
- `RequestDetailPage`
- `EmptyState`
- `StatusBadge`
- Pipe `statusLabel`
- `RequestsService`
- `RequestsStore` avec Signals
- `deadlineReasonValidator`
- Tests associés

PR #23 fusionnée dans `main`.

### Écrans des cycles — PR #25 fusionnée

Contenu :
- `CycleListPage`
- `CycleFormPage`
- `CycleDashboardPage`
- `CyclesService`
- `dateRangeValidator`
- `CapacityBar`
- Modèle `cycle.model.ts`
- Tests associés
- Routes cycles intégrées dans `app.routes.ts`

Décisions :
- `/cycles` lisible par tous les utilisateurs connectés.
- `/cycles/nouveau`, `/cycles/:id/modifier` et `/cycles/:id` réservés au lead.
- Le tableau de bord utilise l'endpoint `/summary`, réservé au lead.
- Liste chargée en une page de 100 cycles, sans pagination.
- Effort et score affichés `—` lorsqu'ils sont nuls.

**PR #25 confirmée fusionnée le 2026-12-11 à 12:46:32 UTC.**

Titre : `feature/ecrans cycles`  
Branche source : `feature/ecrans-cycles`  
Branche cible : `main`

Youssef a ensuite :
- Basculé sur `main`.
- Exécuté `git pull --ff-only origin main`.
- Récupéré le commit `c368f1f`.
- Supprimé la branche locale `feature/ecrans-cycles`.
- Vérifié un état Git propre : `## main...origin/main`.

### Estimation, arbitrage et journal des décisions

Le backend prend en charge l'estimation RICE, les décisions et les contrôles de capacité.

Le frontend doit intégrer ces possibilités dans la page de détail d'une demande :
- `EstimateForm` pour l'estimation par le Lead.
- `DecisionForm` pour accepter, reporter ou rejeter avec justification.
- Gestion de `CAPACITY_EXCEEDED` et affichage des suggestions de demandes à reporter.
- `DecisionLog` pour consulter l'historique des décisions.
- Respect des rôles et des transitions métier définies par l'API.

**État de cette intégration frontend à confirmer à partir de la dernière PR et du dépôt. Ne pas la considérer comme terminée uniquement parce que le backend correspondant est terminé.**

Les stakeholders peuvent consulter leurs demandes et leur historique. Seuls les leads peuvent estimer et décider.

Ne pas réimplémenter les règles métier dans Angular : le backend reste la source de vérité.

### Vérification manuelle du seed

Youssef a exécuté avec succès un script PowerShell qui a créé via l'API :
- 5 comptes : un lead et quatre stakeholders.
- 3 cycles.
- 12 demandes.
- 8 estimations.
- 8 décisions.

L'interface a ensuite affiché les statuts attendus :
- 2 soumises.
- 2 estimées.
- 4 acceptées.
- 2 reportées.
- 2 rejetées.

Scores RICE visibles :
- Demande 12 : 14.
- Demande 11 : 2.5.
- Demande 9 : 34.67.
- Demande 7 : 24.
- Demande 6 : 12.57.
- Demande 5 : 60.
- Demande 4 : 18.75.
- Demande 3 : 18.
- Certaines demandes non estimées affichent `—`, ce qui est normal.

Ce seed confirme que les requêtes API ont réussi et que les statuts/scores apparaissent dans la liste. Il ne constitue pas un test automatisé complet des composants Angular, ni une validation exhaustive du workflow.

Le script `seed-fair-share.ps1` est un outil de travail, pas une fonctionnalité de l'application. Il ne doit pas être commité sans décision explicite.

### Design

- Thème sombre actuel.
- Une refonte visuelle de l'interface a été commise.
- Aucune référence Awwwards n'a été choisie ou approuvée.
- Décision actuelle : conserver le style et éviter d'ajouter une refonte visuelle non nécessaire.

---

## 10. Docker

### Architecture Docker actuelle — PR #27 fusionnée

Le `docker-compose.yml` utilise trois services :

- `db` : MySQL 8.0, healthcheck et volume nommé `db_data`.
- `backend` : construit depuis `./backend`, exposé sur le port 5000 et dépend de la disponibilité de MySQL.
- `frontend` : construit depuis `./frontend`, servi par Nginx sur le port 80 du conteneur, publié sur le port 4200 de l'hôte.

Le frontend Docker n'utilise plus `ng serve`.

### Frontend multi-stage

La PR #27 ajoute :

- `frontend/Dockerfile` : build Angular avec `node:24-alpine`, puis service des fichiers statiques avec `nginx:alpine`.
- `frontend/nginx.conf` : configuration Nginx avec fallback SPA (`try_files`) et proxy vers le backend.
- `frontend/.dockerignore`.
- Mise à jour de `frontend/package-lock.json` pour permettre à `npm ci` de fonctionner dans l'environnement Docker.

Le proxy Nginx relaie :
- `/api/` vers `http://backend:5000`.
- `/api-docs` vers `http://backend:5000`.

Les fichiers `frontend/proxy.conf.json` et `frontend/proxy.docker.conf.json` sont conservés pour les workflows de développement existants.

### Vérifications réalisées par Youssef

Commandes exécutées :
- `docker compose build frontend`
- `docker compose up -d`
- `docker compose ps`
- `docker compose logs --tail=100 frontend`
- Requêtes HTTP avec `curl.exe`.

Résultats observés :

| URL | Résultat |
|---|---:|
| `http://localhost:4200/` | 200 |
| `http://localhost:4200/cycles` | 200 |
| `http://localhost:4200/api/auth/me` | 401 |
| `http://localhost:4200/api-docs/` | 200 |

Le 401 sur `/api/auth/me` est attendu sans authentification. Il confirme que la requête atteint l'API à travers le proxy.

Les trois conteneurs étaient démarrés et le frontend Nginx fonctionnait.

### GitHub

- Issue #12 : `Docker : frontend Nginx et vérification depuis un clone propre`.
- Branche : `chore/docker-frontend-nginx`.
- Commit : `3774a07 chore: serve Angular frontend with Nginx`.
- PR #27 : `chore: serve Angular frontend with Nginx`.
- PR #27 fusionnée dans `main`.
- Issue #12 confirmée `CLOSED`.
- Youssef a basculé sur `main`, exécuté `git pull origin main` et vérifié que le working tree était propre.
- La synchronisation locale a récupéré le commit `4590c9b` sur `main`.

### Limites des vérifications

Les vérifications réalisées démontrent :
- Le build de l'image frontend.
- Le démarrage des services Docker.
- Le service des fichiers Angular par Nginx.
- Le fallback SPA sur une route Angular.
- Le relais HTTP vers l'API.
- L'accès à Swagger à travers Nginx.

Elles ne prouvent pas à elles seules :
- Un démarrage depuis un clone indépendant et vierge.
- Une validation exhaustive de la persistance MySQL après recréation des conteneurs.

Ne pas prétendre que ces deux derniers points ont été testés sans preuve spécifique.

### Précautions

- Le volume MySQL `db_data` est conservé.
- `docker compose down` conserve les données.
- `docker compose down -v` supprime également le volume MySQL : ne pas l'utiliser sans nécessité et sans prévenir Youssef.
- `init.sql` ne s'exécute automatiquement que lors de l'initialisation d'un volume MySQL vide.

---

## 11. État réel du projet au 2026-12-11

### Backend

- CRUD cycles et demandes : implémenté et fusionné.
- Estimation RICE : implémentée et fusionnée.
- Décisions et journal : implémentés et fusionnés côté backend.
- Gestion de capacité : implémentée et fusionnée.
- Swagger : implémentée et fusionnée via PR #21.
- Vérifications rapportées : 59/59 pour le smoke test final ; 63/63 pour Swagger.

### Frontend

- Socle Angular et authentification : PR #22 fusionnée.
- Écrans des demandes : PR #23 fusionnée.
- Écrans des cycles et tableau de bord : PR #25 fusionnée.
- Intégration frontend de l'estimation, de l'arbitrage et du journal : vérifier l'état exact de la dernière PR et du dépôt.
- États loading/empty/error : à vérifier et compléter.
- Tests complémentaires : à vérifier après les derniers changements.

### Tests frontend

Résultats communiqués à différents moments :
- 20 tests réussis après le socle initial.
- 30 tests réussis avant les écrans des cycles.
- `npm run build` réussi avant les derniers changements.

Après la fusion de la PR #25, les nouvelles sorties de `npx ng test --no-watch` et `npm run build` doivent être confirmées.

Ne pas affirmer que les anciens résultats couvrent les écrans ajoutés ensuite.

### Docker

- Frontend multi-stage Node + Nginx : PR #27 fusionnée.
- Nginx sert Angular et relaie `/api/` et `/api-docs` vers le backend.
- Docker Compose utilise les trois services `db`, `backend` et `frontend`.
- Build Docker et démarrage des conteneurs vérifiés.
- Routes SPA, proxy API et Swagger vérifiés par requêtes HTTP.
- Issue #12 clôturée.

### Git

Dépôt :
`yuuusooo/Boudhir-Mohamed-Youssef-projet-angular`

PR confirmées fusionnées :
- PR #21 : Swagger.
- PR #22 : authentification Angular.
- PR #23 : écrans des demandes.
- PR #25 : écrans des cycles et tableau de bord.
- PR #27 : frontend Docker avec Nginx.

État Git le plus récent communiqué après la PR #27 :
- Branche : `main`.
- Commit récupéré : `4590c9b`.
- `main` synchronisé avec `origin/main`.
- Working tree propre.

### À ne pas considérer comme terminé sans vérification

- Tests et build après les derniers changements frontend.
- États loading/empty/error complets.
- Vérification depuis un clone propre.
- README final avec capture Swagger.
- Rapport PDF.
- Présentation et préparation de soutenance.

---

## 12. Feuille de route restante

La priorité est de terminer le périmètre défini, sans inventer de nouvelles fonctionnalités.

### Prochaine étape : issue #13 — README avec capture Swagger

Titre :
`README avec capture Swagger`

Contenu demandé par l'issue :
- Prérequis.
- Commande de démarrage.
- URLs.
- Capture de Swagger UI.
- Sources citées.

Le contenu du README doit être validé par Youssef avant sa rédaction.

Proposition de contenu :
- Présentation courte de Fair Share.
- Problématique et objectifs.
- Fonctionnalités réellement implémentées.
- Technologies utilisées.
- Architecture générale.
- Prérequis Docker.
- Configuration `.env`.
- Commandes d'installation, de démarrage et d'arrêt.
- URLs de l'application, de l'API et de Swagger.
- Capture réelle de Swagger UI.
- Commandes de tests disponibles.
- Sources officielles des technologies et références de la méthode RICE.

Ne pas inventer une capture. Elle doit provenir de la véritable interface Swagger du projet.

### Après le README

- Vérifier les états loading, empty et error.
- Lancer et corriger les tests frontend.
- Lancer `npm run build`.
- Vérifier le workflow complet avec les deux rôles.
- Vérifier les limites de capacité et les suggestions en cas de dépassement.
- Vérifier le démarrage depuis un clone propre si le temps le permet.

### Livrables finaux

- Documentation technique.
- Rapport PDF.
- Présentation.
- Préparation des questions de soutenance et démonstration.

Ne pas ajouter d'autres fonctionnalités tant que ces éléments ne sont pas terminés.

---

## 13. Kanban et issues GitHub

Attention : les numéros des issues GitHub réelles ne correspondent pas nécessairement aux numéros de la feuille de route initiale ci-dessous.

Les numéros de PR, les numéros d'issues GitHub et les sous-jalons internes comme 10a/10b ne sont pas interchangeables.

### Issues GitHub récentes confirmées

- Issue #12 : Docker frontend Nginx et vérifications — `CLOSED`.
- Issue #13 : README avec capture Swagger — `OPEN`, prochaine étape.

Vérifier les intitulés et statuts directement sur GitHub avant toute mise à jour supplémentaire.

### Feuille de route initiale

Les 29 sujets prévus initialement :

1. Cahier des charges.
2. Validation des hypothèses et périmètre.
3. Maquettes basse fidélité.
4. ERD et schéma de données.
5. Spécification API.
6. Architecture Angular et routage.
7. `init.sql`.
8. Socle Express.
9. Auth JWT et rôles.
10. CRUD cycles.
11. CRUD demandes.
12. Estimation et score.
13. Décisions et règle de capacité.
14. Swagger.
15. Socle Angular.
16. Auth Angular.
17. Écrans demandes.
18. Formulaires et validateurs.
19. Pipe et store Signals.
20. Écrans cycles et tableau de bord.
21. États chargement, vide et erreur.
22. Test d'un service.
23. Test d'un composant.
24. Dockerfiles et compose.
25. Vérification clone propre.
26. README avec capture Swagger.
27. Documentation technique.
28. Rapport PDF.
29. Présentation et questions-réponses.

Cette liste est une feuille de route historique, pas une source fiable des numéros d'issues GitHub actuels.

Tableau Kanban prévu :
- 📌 Backlog
- 📝 À faire
- 🔄 En cours
- 👀 En revue
- ✅ Terminé

---

## 14. Domaine à maîtriser pour la soutenance

Six notions essentielles :

1. Partie prenante.
2. Estimation.
3. Capacité.
4. Score RICE.
5. Compromis.
6. Décision tracée.

Scénario de démonstration possible :

Une partie prenante demande un export CSV. Le Lead estime l'effort, consulte le score RICE, constate que le cycle est plein et doit reporter une autre demande ou choisir un cycle différent avant de pouvoir accepter l'export.

Il faut être capable d'expliquer :
- Pourquoi le Stakeholder définit Reach et Impact.
- Pourquoi le Lead définit Effort et Confidence.
- Pourquoi le RICE est un outil d'aide à la décision, pas une acceptation automatique.
- Pourquoi une décision doit être justifiée et historisée.
- Pourquoi la capacité est contrôlée côté backend.

---

## 15. Fichiers du projet

Fichiers de définition déjà produits :
- `fair-share-definition-partie-1.md`
- `fair-share-definition-partie-2.md`

Ils contiennent la description, la problématique, les utilisateurs, les exigences, les cas d'utilisation, l'ERD, le DDL, l'API, Angular et la feuille de route.

Destination prévue : `docs/`.

À fusionner en un document unique une fois la définition finalisée.

Le fichier `context.md` reste la source de vérité opérationnelle du projet.

---

## 16. Procédure pour la prochaine séance

1. Vérifier que Youssef est sur `main` et que `main` est synchronisé avec `origin/main`.
2. Vérifier le contenu actuel du dépôt et les fichiers existants avant de proposer une modification.
3. Pour l'issue #13, présenter le contenu prévu du README et attendre l'approbation de Youssef.
4. Vérifier les commandes Docker, les variables `.env.example` et les URLs réellement disponibles.
5. Prévoir une capture réelle de Swagger UI.
6. Rédiger le README uniquement après validation de son contenu.
7. Vérifier les liens, les commandes et les chemins des images.
8. Fournir un patch ciblé dans `C:\dev\patches\`.
9. Attendre que Youssef l'applique et fournisse les sorties réelles.
10. Vérifier le résultat avec les commandes et les captures communiquées.
11. Mettre à jour ce contexte après chaque jalon, avec les résultats réellement observés, le commit, la PR et la fusion uniquement lorsqu'ils sont confirmés.

Ne jamais commencer un patch sur un fichier existant sans avoir son contenu actuel.

---

## 17. Commandes utiles

### Vérifier l'environnement

```powershell
node -v
npm -v
git --version
gh --version
docker --version
docker compose version
npx @angular/cli version