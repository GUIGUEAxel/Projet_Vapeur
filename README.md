# Vapeur
Vapeur est une application web dynamique pour gérer une collection de jeux vidéo. Ce projet utilise Express.js pour le backend, Prisma pour la gestion de base de données avec SQLite, et Handlebars comme moteur de templates.

## Fonctionnalités Principales
L'application Vapeur permet de :

Gestion des Jeux :

Créer, modifier et supprimer des jeux.
Afficher les détails d'un jeu, incluant le titre, la description, la date de sortie, le genre et l'éditeur.
Mettre en avant certains jeux sur la page d'accueil.
Gestion des Genres de Jeux :

Afficher une liste de genres.
Voir les jeux associés à un genre spécifique.
Gestion des Éditeurs de Jeux :

Créer, modifier et supprimer des éditeurs.
Afficher une liste des éditeurs.
Voir les jeux associés à un éditeur spécifique.

## Prérequis
- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [Docker](https://www.docker.com/)
- [Docker compose](https://docs.docker.com/compose/)

## Secret à Configurer

- jwt_secret
- db_password

## Installation

1. **Cloner le dépôt Git :**:

   ```bash
   git clone <REPO_URL>
   cd Vapeur
   ```
2. **Créer le secret JWT :**:

   ```bash
   mkdir -p secrets 
   echo "maCleSecrete123" > secrets/jwt_secret.txt
   ```

3. **Démarrer les conteneurs :**

   ```bash
   docker-compose up --build
   ```

## Structure du Projet
├── prisma/
│   ├── schema.prisma
│   └── database.db         # SQLite 
├── nginx/
│   └── nginx.conf          # Configuration du reverse proxy
├── secrets/
│   ├── jwt_secret.txt      # Clé secrète JWT (Docker secret)
│   └── db_password.txt     # Mot de passe DB (Docker secret)
├── Dockerfile
├── docker-compose.yml
└── README.md

Créer par Virgile Marion
