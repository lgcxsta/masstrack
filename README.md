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
- **Affichage** : thème clair/sombre et interface adaptée au mobile.

## Prérequis et récupération du projet

- Docker Desktop (ou Docker Engine avec Docker Compose), démarré ;
- Git.

```bash
git clone https://github.com/lgcxsta/masstrack
cd masstrack
```

## Environnement de développement

L’image est construite localement et le dossier `./src` est monté dans le conteneur : les modifications du code sont visibles immédiatement.

### Configuration

Tout est déjà défini dans `compose.dev.yaml` (port 8080, accès à la base, `APP_DEBUG=true`). La configuration PHP se trouve dans `docker/php.dev.ini`.

### Lancer

```bash
docker compose -f compose.dev.yaml up -d --build
```

Application : http://localhost:8080

### Vérifier, arrêter, relancer

```bash
docker compose -f compose.dev.yaml ps
docker compose -f compose.dev.yaml stop
docker compose -f compose.dev.yaml start
```

Les services `web` et `db` doivent être démarrés, et `db` doit être `healthy`.

### Tout supprimer

```bash
docker compose -f compose.dev.yaml down -v
```

(L’option `-v` supprime aussi les comptes et les données.)

## Environnement de production

L’image `lgcxsta/masstrack:prod` est téléchargée depuis Docker Hub : rien n’est construit sur la machine de production. Le code est déjà contenu dans l’image.

### Configuration

- Fichiers nécessaires : `compose.prod.yaml` et `db/init.sql`.
- Port 8081, `APP_DEBUG=false`, redémarrage automatique (`restart: always`).
- La configuration PHP (`docker/php.prod.ini`) est intégrée à l’image.
- Les mots de passe de `compose.prod.yaml` sont des valeurs de démonstration, prévues pour un usage local. Ils devraient être remplacés avant une vraie mise en ligne.

### Lancer

```bash
docker compose -f compose.prod.yaml pull
docker compose -f compose.prod.yaml up -d
```

Application : http://localhost:8081

### Vérifier, arrêter, relancer

```bash
docker compose -f compose.prod.yaml ps
docker compose -f compose.prod.yaml stop
docker compose -f compose.prod.yaml start
```

### Tout supprimer

```bash
docker compose -f compose.prod.yaml down -v
```

(Attention : l’option `-v` supprime aussi les comptes et les données.)

## Images Docker Hub

Les deux versions de l’image sont disponibles sur [Docker Hub](https://hub.docker.com/r/lgcxsta/masstrack/tags) :

- `lgcxsta/masstrack:dev`
- `lgcxsta/masstrack:prod`

### Construire et publier (auteurs du projet)

```bash
docker login

docker build --platform linux/amd64 --build-arg APP_ENV=dev -t lgcxsta/masstrack:dev .
docker push lgcxsta/masstrack:dev

docker build --platform linux/amd64 --build-arg APP_ENV=prod -t lgcxsta/masstrack:prod .
docker push lgcxsta/masstrack:prod
```

## Architecture générale

**Technologies utilisées :**

- **Front** -> HTML, CSS, JavaScript ;
- **Backend** -> PHP 8.3 (`api.php`, accès base via PDO) ;
- **Base de données** -> MySQL 8.4 (version LTS).

**Architecture de l'application**

```text
┌──────────────────────┐   HTTP / JSON   ┌──────────────────────┐    PDO / SQL    ┌──────────────────────┐
│      Navigateur      │ ──────────────> │    Serveur web       │ ──────────────> │   Base de données    │
│  HTML / CSS / JS     │ <────────────── │  Apache + PHP 8.3    │ <────────────── │      MySQL 8.4       │
└──────────────────────┘                 └──────────────────────┘                 └──────────────────────┘
```

- Le **front-end** est une application one-page (`index.html` charge les scripts, et le JS génère les écrans).
- Le **back-end** `api.php` reçoit les requêtes et répond en JSON.
- La **base de données** `masstrack` contient la table `utilisateurs` (identifiant, mot de passe haché, rôle, abonnement et données de suivi (JSON stocké en texte)).

#### Actions de l’API

| Méthode | Action     | Description                              |
| ------- | ---------- | ---------------------------------------- |
| POST    | `register` | Créer un compte                          |
| POST    | `login`    | Se connecter                             |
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
│   └── init.sql           ## Création de la base et de la table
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

Chaque environnement utilise deux conteneurs, reliés par le réseau par défaut de Docker Compose.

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

| Conteneur | Image                                                           | Contenu                                                            | Port exposé                                    |
| --------- | --------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------- |
| `web`     | `lgcxsta/masstrack:dev` ou `:prod` (basée sur `php:8.3-apache`) | Apache, PHP, extension `pdo_mysql`, code de `src/`, configuration PHP | 8080 (dev) ou 8081 (prod) vers 80           |
| `db`      | `mysql:8.4`                                                     | Serveur MySQL et base `masstrack`                                  | Aucun (accessible uniquement entre conteneurs) |

#### Fonctionnement

- **Communication** : PHP joint MySQL grâce au nom de service `db` (variable `DB_HOST`).
- **Configuration** : les identifiants de la base sont transmis par des variables d’environnement.
- **Démarrage** : `web` attend que le contrôle de santé (`healthcheck`) de `db` réussisse.
- **Initialisation** : `init.sql` est exécuté uniquement au premier démarrage, quand le volume est vide.
- **Persistance** : les données restent dans le volume après l’arrêt des conteneurs.
- **Code source** : en développement, `./src` est monté dans le conteneur ; en production, le code est copié dans l’image.

## Différences entre les deux environnements

| Caractéristique          | Développement                                      | Production                                      |
| ------------------------ | -------------------------------------------------- | ----------------------------------------------- |
| Fichier Compose          | `compose.dev.yaml`                                 | `compose.prod.yaml`                             |
| Nom du projet Compose    | `masstrack-dev`                                    | `masstrack-prod`                                |
| Adresse de l’application | http://localhost:8080                              | http://localhost:8081                           |
| Image web                | `lgcxsta/masstrack:dev`                            | `lgcxsta/masstrack:prod`                        |
| Origine de l’image       | Construite localement (`build`)                    | Téléchargée depuis Docker Hub                   |
| Code source              | Monté depuis `./src` (modifications immédiates)    | Copié dans l’image (reconstruction nécessaire)  |
| Configuration PHP        | `php.dev.ini`                                      | `php.prod.ini`                                  |
| `display_errors`         | `On`                                               | `Off`                                           |
| `display_startup_errors` | `On`                                               | `Off`                                           |
| `error_reporting`        | `E_ALL`                                            | `E_ALL & ~E_DEPRECATED & ~E_STRICT`             |
| `APP_DEBUG`              | `true` (détail des erreurs de connexion à la base) | `false` (message générique « Erreur serveur. ») |
| Redémarrage automatique  | Non                                                | Oui (`restart: always`)                         |
| Volume de la base        | `db_dev_data`                                      | `db_prod_data`                                  |

### Pourquoi un build local plutôt qu’un pull de `:dev` ?

Bien que l’image `lgcxsta/masstrack:dev` soit publiée sur Docker Hub (à titre de publication complète des deux variantes et d’alternative de récupération manuelle), `compose.dev.yaml` effectue volontairement un build local pour plusieurs raisons techniques :
- **Cohérence stricte avec le dépôt** : en développement, les modifications portent souvent non seulement sur `./src` (monté en volume), mais aussi sur le `Dockerfile`, les dépendances système/PHP ou la configuration (`docker/php.dev.ini`). Un build local évite de travailler avec un tag `:dev` désynchronisé ou oublié lors d’un `docker push`.
- **Boucle d’itération rapide et fiable** : le développeur n’a pas à dépendre d’un aller-retour sur le registre Docker Hub à chaque ajustement d’environnement, ni à risquer d’écraser ou de polluer une image partagée avec un état intermédiaire.
- **Séparation claire des responsabilités avec la production** : `compose.prod.yaml` impose un `pull` sans build sur `lgcxsta/masstrack:prod` afin de valider un artefact figé et reproductible, tandis que l’environnement `dev` privilégie la réactivité et la fidélité au code local.

## Vérification

Les deux environnements doivent être lancés.

### Accès

| Accès                         | Utilisateur                        | Mot de passe     |
| ----------------------------- | ---------------------------------- | ---------------- |
| Base de données (application) | `masstrack_user`                   | `masstrack_pass` |
| Base de données (root)        | `root`                             | `root_password`  |
| Application                   | Compte à créer via « Inscris-toi » | Au choix         |

### 1. Changement de code

1. Dans `src/script/views.js`, modifier un texte et enregistrer (Ctrl+S).
2. Actualiser les deux pages (Ctrl+F5).

Résultat attendu : le texte change en développement (8080), mais pas en production (8081).

### 2. Affichage des erreurs

Arrêter les bases de données :

```bash
docker compose -f compose.dev.yaml stop db
docker compose -f compose.prod.yaml stop db
```

Ouvrir ensuite :

- http://localhost:8080/api.php : message détaillé (« Erreur de connexion : … ») ;
- http://localhost:8081/api.php : message générique (« Erreur serveur. »).

Redémarrer les bases de données :

```bash
docker compose -f compose.dev.yaml start db
docker compose -f compose.prod.yaml start db
```
