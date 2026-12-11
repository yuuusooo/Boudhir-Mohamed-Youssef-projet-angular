# Fair Share

Application web de gestion et de priorisation des demandes adressées à une équipe d'ingénierie, en tenant compte de la capacité disponible au sein de chaque cycle de développement.

Fair Share permet aux parties prenantes de soumettre leurs demandes et au responsable de l'équipe de les évaluer, de les prioriser et de prendre des décisions transparentes.

## Fonctionnalités principales

- **Authentification et gestion des rôles** : inscription et connexion avec les rôles `stakeholder` et `lead`.
- **Gestion des demandes** : création, consultation, modification et suivi des demandes.
- **Priorisation RICE** : évaluation des demandes selon leur portée, leur impact, le niveau de confiance et l'effort estimé.
- **Gestion des cycles** : création et suivi des cycles de développement avec une capacité définie.
- **Gestion de la capacité** : contrôle de la capacité disponible avant l'acceptation d'une demande.
- **Prise de décision** : acceptation, report ou rejet d'une demande, avec justification.
- **Journal des décisions** : conservation de l'historique des décisions.
- **Tableau de bord** : visualisation des cycles et de leur état d'avancement.

### Méthode de priorisation RICE

Le score RICE est calculé selon la formule suivante :

`RICE = Reach × Impact × (Confidence / 100) / Effort`

Les estimations sont utilisées pour faciliter la comparaison et la priorisation des demandes. Le score est arrondi à deux décimales.

## Technologies utilisées

| Partie | Technologies |
|---|---|
| Frontend | Angular 21, TypeScript, RxJS, Signals |
| Backend | Node.js 24, Express 5, TypeScript |
| Base de données | MySQL 8.0 |
| Accès aux données | mysql2 |
| Validation | Zod |
| Authentification | JWT, bcryptjs |
| Documentation API | OpenAPI, Swagger UI |
| Déploiement local | Docker Compose, Nginx |

## Architecture

L'application repose sur trois services Docker :

- **Frontend** : application Angular servie par Nginx.
- **Backend** : API REST développée avec Express.
- **Database** : base de données MySQL.

Le frontend communique avec le backend via les routes `/api`. Nginx assure également le routage des requêtes vers l'API et l'interface Swagger.

```text
Fair Share
│
├── frontend/       Application Angular
│
├── backend/        API Node.js / Express
│   └── db/         Initialisation MySQL
│
├── docs/           Documentation et captures
├── presentation/   Présentation du projet
├── rapport/        Rapport du projet
│
├── docker-compose.yml
└── .env.example
```

## Prérequis

Avant de démarrer le projet, installer :

- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- Docker Compose (inclus dans Docker Desktop)

Docker Desktop doit être démarré avant l'exécution des commandes.

## Installation et démarrage

### 1. Cloner le dépôt

```powershell
git clone https://github.com/yuuusooo/Boudhir-Mohamed-Youssef-projet-angular.git
cd Boudhir-Mohamed-Youssef-projet-angular
```

### 2. Configurer les variables d'environnement

Créer le fichier `.env` à partir du fichier fourni :

```powershell
Copy-Item .env.example .env
```

Les valeurs fournies sont destinées à la démonstration locale :

| Variable | Valeur de démonstration |
|---|---|
| `DB_NAME` | `fairshare` |
| `DB_USER` | `fairshare` |
| `DB_PASSWORD` | `fairshare_demo` |
| `DB_ROOT_PASSWORD` | `root_demo` |
| `API_PORT` | `5000` |
| `JWT_SECRET` | `demo_secret_a_changer_demonstration_uniquement` |
| `JWT_EXPIRES_IN` | `1h` |

Ces valeurs ne doivent pas être utilisées dans un environnement de production.

### 3. Construire et démarrer les services

À la racine du projet, exécuter :

```powershell
docker compose up --build -d
```

Docker Compose construit les images nécessaires et démarre les trois services : frontend, backend et base de données.

### 4. Arrêter les services

```powershell
docker compose down
```

Cette commande arrête et supprime les conteneurs sans supprimer le volume de données MySQL.

**Attention :** `docker compose down -v` supprime également le volume de la base de données et donc les données persistées.

## Accès à l'application

Une fois les services démarrés, les différentes interfaces sont accessibles aux adresses suivantes :

| Service | URL |
|---|---|
| Application web | http://localhost:4200 |
| API REST | http://localhost:5000/api |
| Documentation Swagger | http://localhost:5000/api-docs |
| Spécification OpenAPI JSON | http://localhost:5000/api-docs.json |

## Documentation de l'API

La documentation interactive de l'API est disponible via Swagger UI.

Elle permet de consulter les endpoints documentés, leurs paramètres, les schémas de données et les réponses possibles, ainsi que d'effectuer des requêtes directement depuis l'interface.

### Captures d'écran

**Interface Swagger UI — première vue**

![Swagger UI - Vue 1](docs/images/swagger-ui1.png)

**Interface Swagger UI — deuxième vue**

![Swagger UI - Vue 2](docs/images/swagger-ui2.png)

## Tests

Pour exécuter les tests du frontend :

```powershell
cd frontend
npm test
```

## Références

### Documentation officielle

- [Angular](https://angular.dev/)
- [Node.js](https://nodejs.org/docs/latest/api/)
- [Express](https://expressjs.com/)
- [MySQL](https://dev.mysql.com/doc/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Nginx](https://nginx.org/en/docs/)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [Swagger UI](https://swagger.io/tools/swagger-ui/)

### Méthode RICE

- Sean McBride, [RICE: Simple prioritization for product managers — Intercom](https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/).

---

Projet universitaire — Fair Share.