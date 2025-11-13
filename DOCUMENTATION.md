# Documentation Technique - StudentCourseAPI

## Introduction

**StudentCourseAPI** est une API REST pédagogique développée en Node.js/Express. Cette application permet de gérer des étudiants et des cours sans base de données, utilisant un stockage en mémoire pour des fins pédagogiques.

### Objectifs du projet

-   Démonstration des bonnes pratiques de développement
-   Application des standards de qualité (ESLint, Prettier)
-   Mise en place d'une suite de tests automatisés (unitaires et intégration)
-   Documentation technique complète
-   Intégration d'outils d'analyse statique

### Technologies utilisées

-   **Node.js** : Runtime JavaScript
-   **Express** : Framework web pour Node.js
-   **Jest** : Framework de tests
-   **Supertest** : Bibliothèque pour tester les APIs HTTP
-   **Swagger/OpenAPI** : Documentation interactive de l'API
-   **ESLint** : Analyseur de code statique
-   **Prettier** : Formateur de code

---

## Installation et configuration

### Prérequis

-   Node.js (version 14 ou supérieure)
-   npm (gestionnaire de paquets Node.js)

### Installation

1. **Cloner le dépôt** :

```bash
git clone <repository-url>
cd student-course-api
```

2. **Installer les dépendances** :

```bash
npm install
```

3. **Lancer l'application en mode développement** :

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000` (ou le port défini dans la variable d'environnement `PORT`).

### Scripts disponibles

-   `npm start` : Lance l'application en mode production
-   `npm run dev` : Lance l'application en mode développement avec nodemon
-   `npm test` : Exécute la suite de tests avec Jest
-   `npm run lint` : Vérifie le code avec ESLint
-   `npm run format` : Formate le code avec Prettier

---

## Structure du projet

```
student-course-api/
├── src/
│   ├── app.js                    # Point d'entrée de l'application Express
│   ├── routes/
│   │   ├── students.js           # Routes pour les étudiants
│   │   └── courses.js            # Routes pour les cours
│   ├── controllers/
│   │   ├── studentsController.js # Logique métier pour les étudiants
│   │   └── coursesController.js  # Logique métier pour les cours
│   └── services/
│       └── storage.js             # Service de stockage en mémoire
├── tests/
│   ├── unit/
│   │   └── storage.test.js       # Tests unitaires du service storage
│   └── integration/
│       └── app.test.js           # Tests d'intégration de l'API
├── coverage/                      # Rapports de couverture de code
├── swaggerDef.js                  # Configuration Swagger
├── jest.config.js                 # Configuration Jest
├── eslint.config.mjs              # Configuration ESLint
├── package.json                   # Dépendances et scripts
└── README.md                      # Documentation utilisateur
```

### Description des modules

#### `src/app.js`

Point d'entrée principal de l'application. Configure Express, les middlewares, les routes, Swagger et les gestionnaires d'erreurs.

#### `src/routes/`

Définit les routes HTTP et les associe aux contrôleurs correspondants.

#### `src/controllers/`

Contient la logique métier pour chaque ressource. Valide les données d'entrée et appelle les services appropriés.

#### `src/services/storage.js`

Service de stockage en mémoire qui gère :

-   Les étudiants (`students`)
-   Les cours (`courses`)
-   Les inscriptions (`enrollments`)

---

## API Endpoints

### Base URL

```
http://localhost:3000
```

### Documentation interactive

Accédez à la documentation Swagger interactive à l'adresse :

```
http://localhost:3000/api-docs
```

### Endpoints - Étudiants

#### GET /students

Récupère la liste des étudiants avec pagination et filtres.

**Paramètres de requête** :

-   `name` (string, optionnel) : Filtrer par nom
-   `email` (string, optionnel) : Filtrer par email
-   `page` (integer, défaut: 1) : Numéro de page
-   `limit` (integer, défaut: 10) : Nombre d'éléments par page

**Réponse 200** :

```json
{
    "students": [
        {
            "id": 1,
            "name": "Alice",
            "email": "alice@example.com"
        }
    ],
    "total": 3
}
```

#### GET /students/:id

Récupère un étudiant spécifique avec ses cours.

**Paramètres** :

-   `id` (path, requis) : ID de l'étudiant

**Réponse 200** :

```json
{
    "student": {
        "id": 1,
        "name": "Alice",
        "email": "alice@example.com"
    },
    "courses": [
        {
            "id": 1,
            "title": "Math",
            "teacher": "Mr. Smith"
        }
    ]
}
```

**Réponse 404** : Étudiant non trouvé

#### POST /students

Crée un nouvel étudiant.

**Corps de la requête** :

```json
{
    "name": "David",
    "email": "david@example.com"
}
```

**Réponse 201** :

```json
{
    "id": 4,
    "name": "David",
    "email": "david@example.com"
}
```

**Réponse 400** : Paramètres manquants ou email déjà utilisé

#### PUT /students/:id

Met à jour un étudiant existant.

**Paramètres** :

-   `id` (path, requis) : ID de l'étudiant

**Corps de la requête** :

```json
{
    "name": "Alicia",
    "email": "alicia@example.com"
}
```

_Note : Les champs sont optionnels, seuls les champs fournis seront mis à jour._

**Réponse 200** : Étudiant mis à jour
**Réponse 400** : Email déjà utilisé
**Réponse 404** : Étudiant non trouvé

#### DELETE /students/:id

Supprime un étudiant.

**Paramètres** :

-   `id` (path, requis) : ID de l'étudiant

**Réponse 204** : Suppression réussie
**Réponse 400** : Impossible de supprimer (étudiant inscrit à un cours)
**Réponse 404** : Étudiant non trouvé

---

### Endpoints - Cours

#### GET /courses

Récupère la liste des cours avec pagination et filtres.

**Paramètres de requête (query)** :

-   `title` (string, optionnel) : Filtrer par titre
-   `teacher` (string, optionnel) : Filtrer par enseignant
-   `page` (integer, défaut: 1) : Numéro de page
-   `limit` (integer, défaut: 10) : Nombre d'éléments par page

**Réponse 200** :

```json
{
    "courses": [
        {
            "id": 1,
            "title": "Math",
            "teacher": "Mr. Smith"
        }
    ],
    "total": 4
}
```

#### GET /courses/:id

Récupère un cours spécifique avec ses étudiants inscrits.

**Paramètres** :

-   `id` (path, requis) : ID du cours

**Réponse 200** :

```json
{
    "course": {
        "id": 1,
        "title": "Math",
        "teacher": "Mr. Smith"
    },
    "students": [
        {
            "id": 1,
            "name": "Alice",
            "email": "alice@example.com"
        }
    ]
}
```

**Réponse 404** : Cours non trouvé

#### POST /courses

Crée un nouveau cours.

**Corps de la requête** :

```json
{
    "title": "French",
    "teacher": "Ms. Dubois"
}
```

**Réponse 201** :

```json
{
    "id": 5,
    "title": "French",
    "teacher": "Ms. Dubois"
}
```

**Réponse 400** : Paramètres manquants

#### PUT /courses/:id

Met à jour un cours existant.

**Paramètres** :

-   `id` (path, requis) : ID du cours

**Corps de la requête** :

```json
{
    "title": "Updated Title",
    "teacher": "Updated Teacher"
}
```

**Réponse 200** : Cours mis à jour
**Réponse 400** : Titre déjà utilisé
**Réponse 404** : Cours non trouvé

#### DELETE /courses/:id

Supprime un cours.

**Paramètres** :

-   `id` (path, requis) : ID du cours

**Réponse 204** : Suppression réussie
**Réponse 400** : Impossible de supprimer (étudiants inscrits)
**Réponse 404** : Cours non trouvé

---

### Endpoints - Inscriptions

#### POST /courses/:courseId/students/:studentId

Inscrit un étudiant à un cours.

**Paramètres** :

-   `courseId` (path, requis) : ID du cours
-   `studentId` (path, requis) : ID de l'étudiant

**Réponse 201** :

```json
{
    "success": true
}
```

**Réponse 400** : Erreur (cours/étudiant non trouvé, déjà inscrit, cours plein)

#### DELETE /courses/:courseId/students/:studentId

Désinscrit un étudiant d'un cours.

**Paramètres** :

-   `courseId` (path, requis) : ID du cours
-   `studentId` (path, requis) : ID de l'étudiant

**Réponse 204** : Désinscription réussie
**Réponse 404** : Inscription non trouvée

---

## Tests

### Structure des tests

Le projet utilise **Jest** comme framework de tests avec deux types de tests :

1. **Tests unitaires** (`tests/unit/`) : Testent les fonctions isolées
2. **Tests d'intégration** (`tests/integration/`) : Testent les endpoints HTTP complets

### Exécution des tests

```bash
npm test -- --coverage
```

### Configuration Jest

La configuration Jest se trouve dans `jest.config.js` :

-   Environnement : Node.js
-   Collecte de couverture activée
-   Couverture collectée depuis `src/**/*.js`
-   Rapports générés dans `coverage/`

### Couverture de code

Après l'exécution des tests, un rapport de couverture est généré dans le dossier `coverage/`. Consultez `coverage/lcov-report/index.html` pour une visualisation détaillée.

---

## Outils de qualité

### ESLint

ESLint est configuré pour analyser le code et détecter les erreurs potentielles.

**Configuration** : `eslint.config.mjs`

**Exécution** :

```bash
npm run lint
```

**Règles principales** :

-   Utilisation de la configuration recommandée de ESLint
-   Avertissement pour les variables non utilisées
-   Console.log autorisé (pour le développement)

### Prettier

Prettier formate automatiquement le code pour assurer une cohérence de style.

**Exécution** :

```bash
npm run format
```

### Workflow recommandé

1. Écrire le code
2. Exécuter `npm run lint` pour vérifier les erreurs
3. Exécuter `npm run format` pour formater le code
4. Exécuter `npm test` pour vérifier que les tests passent
5. Commit et push

---

## Documentation Swagger

### Accès à la documentation

La documentation Swagger est accessible à l'adresse :

```
http://localhost:3000/api-docs
```

### Configuration

La configuration Swagger se trouve dans :

-   `swaggerDef.js` : Définition de base (OpenAPI 3.0.0)
-   Commentaires JSDoc dans les contrôleurs : Documentation des endpoints

### Structure Swagger

Les endpoints sont documentés directement dans les contrôleurs à l'aide de commentaires JSDoc :

### Tags disponibles

-   **Students** : Gestion des étudiants
-   **Courses** : Gestion des cours
-   **Enrollments** : Gestion des inscriptions entre les étudiants et les cours
