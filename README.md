# MassTrack - Conteneurisation Docker

## Fonctionnalités de l’application

MassTrack est une application web de suivi de la nutrition et de la musculation, destinée aux personnes qui souhaitent prendre de la masse. Elle réunit dans un même espace les repas, les entraînements, l’évolution du poids et les habitudes quotidiennes.

- **Compte utilisateur** : inscription, connexion et sauvegarde des données dans la db.
- **Tableau de bord** : vue d’ensemble du poids, du menu, de la séance du jour, de l’hydratation, des habitudes et des courses.
- **Nutrition** :
  - menu de la semaine avec les repas à cocher une fois consommés ;
  - ajustement des portions et consultation des recettes ;
  - liste de courses générée à partir des repas ;
  - suivi de l’eau et des compléments ;
  - conseils nutritionnels.
- **Calculateur de calories** : estimation des besoins selon l’âge, la taille, le poids, l’activité et le surplus choisi, avec la répartition en protéines, glucides et lipides.
- **Entraînement** : planification de la semaine avec quatre séances, saisie des charges et des répétitions, et conseils de progression.
- **Suivi du poids** : enregistrement des pesées et du tour de taille, graphique d’évolution et rythme de progression.
- **Habitudes** : ajout, modification et suppression de tâches quotidiennes, avec un historique sur 14 jours.
- **Affichage** : thème claire/sombre et interface adaptée au mobile.

## Instructions d’installation & exécution

### Prérequis

- Docker Desktop (ou Docker Engine avec Docker Compose), démarré ;
- Git.

### Lancer l’application

```bash
git clone https://github.com/lgcxsta/masstrack
cd masstrack

docker compose -f compose.prod.yaml up -d
docker compose -f compose.dev.yaml up -d --build
```

- Développement : http://localhost:8080
- Production : http://localhost:8081

### Vérifier l’état des conteneurs

```bash
docker compose -f compose.dev.yaml ps
docker compose -f compose.prod.yaml ps
```

Les services `web` et `db` doivent être démarrés, et `db` doit être `healthy`.

### Arrêter et relancer

```bash
# Arrêter
docker compose -f compose.dev.yaml stop
docker compose -f compose.prod.yaml stop

# Relancer
docker compose -f compose.dev.yaml start
docker compose -f compose.prod.yaml start
```

### Tout supprimer

```bash
docker compose -f compose.dev.yaml down -v
docker compose -f compose.prod.yaml down -v
```

(L’option `-v` supprime aussi les comptes et les données.)

## Architecture générale

**Technologies Utilisées :**

- **Front** -> HTML, CSS, JavaScript ;
- **Backend** -> PHP 8.3 (`api.php`, accès base via PDO) ;
- **Base de données** -> MySQL 8.4 ;

**Architecture de l'application**

```text
┌──────────────────────┐   HTTP / JSON   ┌──────────────────────┐    PDO / SQL    ┌──────────────────────┐
│      Navigateur      │ ──────────────> │    Serveur web       │ ──────────────> │   Base de données    │
│  HTML / CSS / JS     │ <────────────── │  Apache + PHP 8.3    │ <────────────── │      MySQL 8.4       │
└──────────────────────┘                 └──────────────────────┘                 └──────────────────────┘
```

- Le **front-end** est une application onepage (`index.html` charge les scripts, et le JS génère les écrans).
- Le **back-end** `api.php` reçoit les requêtes et répond en JSON.
- La **base de données** `masstrack` contient la table `utilisateurs` (identifiant, mot de passe haché, rôle, abonnement et données de suivi (JSON stocké en texte)).

#### Actions de l’API

| Méthode | Action     | Description                              |
| ------- | ---------- | ---------------------------------------- |
| POST    | `register` | Créer un compte                          |
| POST    | `login`    | Login                                    |
| GET     | `load`     | Charger les données d’un utilisateur     |
| POST    | `save`     | Sauvegarder les données d’un utilisateur |

#### Organisation des fichiers

```text
.
├── Dockerfile
├── .dockerignore
├── compose.dev.yaml
├── compose.prod.yaml
├── README.md
├── db/
│   └── init.sql           ## Création de la table et du compte de test
├── docker/
│   ├── php.dev.ini        ## Configuration PHP de développement
│   └── php.prod.ini       ## Configuration PHP de production
└── src/
    ├── index.html         ## Point d’entrée
    ├── api.php            ## API back-end
    ├── styles/
    │   └── style.css
    └── script/
        ├── state.js       ## État, chargement et sauvegarde
        ├── data.js        ## Données des repas
        ├── views.js       ## Génération du front
        └── app.js         ## Actions et événements
```

### Architecture Docker

L’application utilise deux conteneurs, reliés par le réseau par défaut de Docker Compose.

```text
                         Machine hôte
                 http://localhost:8080 (dev)
                 http://localhost:8081 (prod)
                              │
┌─────────────────────────────┼─────────────────────────────┐
│ Réseau Docker Compose       ▼ port 80                     │
│                                                           │
│   ┌─────────────────────┐          ┌──────────────────┐   │
│   │ Service « web »     │  db:3306 │ Service « db »   │   │
│   │ Apache + PHP 8.3    │ ───────> │ MySQL 8.4        │   │
│   │ Front-end + api.php │          │ Base masstrack   │   │
│   └─────────────────────┘          └────────┬─────────┘   │
│                                             │             │
└─────────────────────────────────────────────┼─────────────┘
                                              ▼
                                  Volume persistant MySQL
                               (db_dev_data / db_prod_data)
```

| Conteneur | Image                                                           | Contenu                                                                         | Port exposé                                    |
| --------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------- |
| `web`     | `lgcxsta/masstrack:dev` ou `:prod` (basée sur `php:8.3-apache`) | Apache, PHP, extensions `pdo` et `pdo_mysql`, code de `src/`, configuration PHP | 8080 (dev) ou 8081 (prod) vers 80              |
| `db`      | `mysql:8.4`                                                     | Serveur MySQL et base `masstrack`                                               | Aucun (accessible uniquement entre conteneurs) |

#### Fonctionnement

- **Communication** : PHP joint MySQL grâce au nom de service `db` (variable `DB_HOST`).
- **Configuration** : les identifiants de la base sont transmis par des variables d’environnement.
- **Démarrage** : `web` attend que le contrôle de santé (`healthcheck`) de `db` réussisse.
- **Initialisation** : `init.sql` est exécuté uniquement au premier démarrage, quand le volume est vide.
- **Persistance** : les données restent dans le volume après l’arrêt des conteneurs.
- **Code source** : en développement, `./src` est monté dans le conteneur (modifications visibles immédiatement) ; en production, le code est copié dans l’image.

## Indication de 2 environnements choisis et les caractéristiques les différentiant

**Environnements choisis**

- Environnement de développement ;
- Environnement de production ;

**Environnements choisis**

- Environnement de développement (`compose.dev.yaml`) ;
- Environnement de production (`compose.prod.yaml`).

| Caractéristique          | Développement                                      | Production                                          |
| ------------------------ | -------------------------------------------------- | --------------------------------------------------- |
| Nom du projet Compose    | `masstrack-dev`                                    | `masstrack-prod`                                    |
| Adresse de l’application | http://localhost:8080                              | http://localhost:8081                               |
| Image web                | `lgcxsta/masstrack:dev`                            | `lgcxsta/masstrack:prod`                            |
| Origine de l’image       | Construction locale possible (`build`)             | Image déjà construite (pas de `build` dans Compose) |
| Code source              | Monté depuis `./src` (modifications immédiates)    | Copié dans l’image (reconstruction nécessaire)      |
| Configuration PHP        | `php.dev.ini`                                      | `php.prod.ini`                                      |
| `display_errors`         | `On`                                               | `Off`                                               |
| `display_startup_errors` | `On`                                               | `Off`                                               |
| `error_reporting`        | `E_ALL`                                            | `E_ALL & ~E_DEPRECATED & ~E_STRICT`                 |
| `APP_DEBUG`              | `true` (détail des erreurs de connexion à la base) | `false` (message générique « Erreur serveur. »)     |
| Redémarrage automatique  | Non                                                | Oui (`restart: always`)                             |
| Volume de la base        | `db_dev_data`                                      | `db_prod_data`                                      |

## Vérification

### Accès

| Accès                         | Utilisateur                        | Mot de passe     |
| ----------------------------- | ---------------------------------- | ---------------- |
| Base de données (application) | `masstrack_user`                   | `masstrack_pass` |
| Base de données (root)        | `root`                             | `root_password`  |
| Application                   | Compte à créer via « Inscris-toi » | Au choix         |

### 1. Vérification du Changement de code

1. Dans `src/script/views.js`, modifier un texte, faire Ctrl + S
2. Actualiser les deux pages (Ctrl+F5).
3. Vérifier les changements

Résultat attendu : le texte change en développement (8080), mais pas en production (8081).

### 2. Vérification des erreurs

Arrêter les bases de données :

```bash
docker compose -f compose.dev.yaml stop db
docker compose -f compose.prod.yaml stop db
```

Ouvrir ensuite :

- http://localhost:8080/api.php
- http://localhost:8081/api.php

Résultat attendu (8080) : Dans l'environnement de développement, il y as un message détaillé (« Erreur de connexion : … »).
Résultat attendu (8081) : Dans l'environnement de production, il y as un message générique (« Erreur serveur »).

Pour redémarrer les bases de données :

```bash
docker compose -f compose.dev.yaml start db
docker compose -f compose.prod.yaml start db
```

## Liens de partage Docker Hub

[Lien Docker Hub vers l'image](https://hub.docker.com/search?q=lgcxsta)
