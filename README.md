# Annuaire téléphonique — Application Full Stack

Application web de gestion d'un annuaire téléphonique, développée avec **React** côté frontend et **Spring Boot** côté backend. Le projet permet de gérer des contacts et de les associer à des utilisateurs.

## Présentation

Ce projet a été réalisé pour mettre en pratique le développement Full Stack, la conception d'une API REST et la communication entre une interface React et un backend Java connecté à une base de données relationnelle.

## Fonctionnalités

### Utilisateurs
- Création d'un utilisateur.
- Consultation de la liste des utilisateurs.
- Hachage des mots de passe avec **BCrypt** avant leur enregistrement.
- Réponse API dédiée qui ne renvoie pas le mot de passe.

### Contacts
- Création d'un contact associé à un utilisateur.
- Consultation de la liste des contacts et d'un contact par son identifiant.
- Modification et suppression d'un contact.
- Recherche de contacts par nom.
- Informations gérées : nom, prénom, téléphone, email, poste, direction et bureau.

### Qualité et validation
- Validation des données reçues par l'API avec Jakarta Bean Validation.
- Gestion centralisée de plusieurs erreurs API, notamment les données invalides et les conflits d'intégrité.
- DTO dédiés pour la création et la réponse des utilisateurs.

## Technologies

| Partie | Technologies |
|---|---|
| Frontend | React 18, JavaScript, Vite, Axios |
| Backend | Java 24, Spring Boot 4.2, Spring Web MVC |
| Persistance | Spring Data JPA, Hibernate |
| Base de données | MySQL |
| Validation | Jakarta Bean Validation |
| Sécurité des mots de passe | Spring Security Crypto, BCrypt |
| Tests | Maven, dépendances de test Spring Boot |

## Architecture du dépôt

```text
annuaire-telephonique-fullstack/
├── backend/
│   └── src/
│       └── main/
│           ├── java/com/apprendreacoder/
│           │   ├── controller/
│           │   ├── dto/
│           │   ├── model/
│           │   └── service/
│           └── resources/
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── pom.xml
```

Le fichier Maven est situé à la racine du dépôt. Le frontend est un projet Vite indépendant.

## Prérequis

- JDK 24
- Maven
- Node.js et npm
- MySQL

## Installation et lancement

### 1. Cloner le projet

```bash
git clone https://github.com/Thierryyvan/annuaire-telephonique-fullstack.git
cd annuaire-telephonique-fullstack
```

### 2. Préparer MySQL

Créer une base de données nommée :

```sql
CREATE DATABASE annuaire_db;
```

Le backend utilise par défaut le profil MySQL. La configuration se trouve dans `backend/src/main/resources/application-mysql.properties`.

Définir la variable d'environnement `DB_PASSWORD avec le mot de passe de votre utilisateur MySQL. Ne renseignez pas ce mot de passe directement dans le code ou dans le dépôt.

### 3. Lancer le backend

Depuis la racine du projet :

```bash
mvn spring-boot:run
```

L'API est disponible à l'adresse :

`http://localhost:8080`

### 4. Lancer le frontend

Dans un second terminal :

```bash
cd frontend
npm install
npm run dev
```

Vite démarre le frontend et redirige les requêtes commençant par `/api` vers le backend local sur le port 8080.

## API REST

Les principaux endpoints actuellement disponibles sont :

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/api/utilisateurs` | Lister les utilisateurs |
| POST | `/api/utilisateurs` | Créer un utilisateur |
| GET | `/api/contacts` | Lister les contacts |
| GET | `/api/contacts/{id}` | Consulter un contact |
| GET | `/api/contacts/search?q={nom}` | Rechercher des contacts par nom |
| POST | `/api/contacts` | Créer un contact |
| PUT | `/api/contacts/{id}` | Modifier un contact |
| DELETE | `/api/contacts/{id}` | Supprimer un contact |

### Exemple — Créer un utilisateur

`POST /api/utilisateurs`

```json
{
  "nom": "Kone",
  "prenom": "Thierry",
  "email": "thierry@example.com",
  "motDePasse": "MotDePasse123"
}
```

### Exemple — Créer un contact

`POST /api/contacts`

```json
{
  "nom": "Dupont",
  "prenom": "Jean",
  "telephone": "0612345678",
  "email": "jean.dupont@example.com",
  "direction": "Informatique",
  "intitulePoste": "Développeur",
  "bureau": "B12",
  "utilisateurId": 1
}
```

## Lancer les tests

Depuis la racine du projet :

```bash
mvn test
```

## Sécurité — périmètre actuel

Les mots de passe sont hachés avec BCrypt et ne sont pas inclus dans les réponses de l'API utilisateur. Les données entrantes sont également validées côté backend.

**À noter :** l'authentification et la gestion des autorisations par utilisateur ne sont pas encore implémentées. Cette version ne doit donc pas être considérée comme prête pour une mise en production exposée publiquement.

## Pistes d'évolution

- Ajouter une authentification et des autorisations adaptées aux utilisateurs.
- Documenter l'API avec OpenAPI / Swagger.
- Renforcer les tests unitaires et les tests d'intégration.
- Préparer le déploiement avec Docker.

## Auteur

**Thierry Yvan Koné**

- GitHub : [@Thierryyvan](https://github.com/Thierryyvan)
- Projet : [annuaire-telephonique-fullstack](https://github.com/Thierryyvan/annuaire-telephonique-fullstack)
