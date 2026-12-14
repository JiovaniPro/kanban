# Mini Kanban

Mini tableau de tâches façon Kanban, réalisé dans le cadre d'un test technique de
candidature. Une API REST (NestJS) et une interface web (Next.js, état géré avec Zustand),
reliées à une base SQLite via Prisma.

## Fonctionnalités

- Créer, consulter, modifier et supprimer des tâches (suppression avec confirmation).
- Assigner une tâche à un membre de l'équipe, ou à personne.
- Déplacer une tâche entre trois colonnes : **À faire**, **En cours**, **Terminé**. L'interface
  est mise à jour immédiatement et revient en arrière si l'API échoue. Le déplacement se fait par
  glisser-déposer, ou par la liste « Statut » de la carte (clavier et lecteurs d'écran).
- Filtrer par statut (onglets) et par personne (clic sur son avatar), rechercher par titre.
- Créer une tâche directement dans une colonne, avec le statut déjà choisi.
- Raccourcis clavier : `/` pour chercher, `N` pour une nouvelle tâche, `Ctrl` + `Entrée` pour
  valider le formulaire.
- Liste des utilisateurs en lecture seule : pas d'authentification ni d'écran de gestion,
  trois utilisateurs sont créés par le script de seed.

## Stack

| Partie   | Technologies                                                   |
| -------- | -------------------------------------------------------------- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Zustand, Tailwind 4 |
| Backend  | NestJS 11, TypeScript, class-validator, Swagger                |
| Stockage | SQLite via Prisma 7                                            |
| Tests    | Jest et Supertest (API), Vitest et Testing Library (interface) |

## Installation et lancement

Prérequis : Node.js (développé avec la version 24.11) et pnpm 10.

### 1. API (port 3001)

```bash
cd backend
pnpm install
cp .env.example .env
pnpm prisma generate        # client Prisma, non versionné
pnpm prisma migrate deploy  # crée la base
pnpm prisma db seed         # ajoute les utilisateurs
pnpm start:dev
```

`backend/.env.example` contient `DATABASE_URL` et `PORT`.

Une fois l'API lancée, sa documentation Swagger est sur <http://localhost:3001/docs>.

### 2. Interface (port 3000)

Dans un second terminal :

```bash
cd frontend
pnpm install
pnpm dev
```

Ouvrir <http://localhost:3000>. L'API n'autorise (CORS) que cette origine.

- **Adresse de l'API :** `http://localhost:3001` par défaut. Pour la changer, définir
  `NEXT_PUBLIC_API_URL` (par exemple dans `frontend/.env.local`). La valeur est figée au build.
- **Ajouter une dépendance :** utiliser `pnpm add -w`. Le dossier `frontend` est déclaré comme
  racine d'un workspace pnpm, et pnpm refuse un `pnpm add` sans cette option.

## Tests

```bash
cd backend
pnpm test       # logique métier (service)
pnpm test:e2e   # API complète, sur une base test.db recréée à chaque exécution

cd ../frontend
pnpm test       # store Zustand et tableau Kanban
```

Les tests du backend demandent que `pnpm prisma generate` ait été lancé. L'avertissement
`VM Modules is an experimental feature` pendant les tests e2e est attendu (Jest avec Prisma 7).

## API

| Méthode et route          | Rôle                                                       | Codes         |
| ------------------------- | ---------------------------------------------------------- | ------------- |
| `GET /tasks`              | Liste, avec `status`, `assigneeId` et `search` optionnels  | 200, 400      |
| `GET /tasks/:id`          | Consultation                                               | 200, 400, 404 |
| `POST /tasks`             | Création                                                   | 201, 400      |
| `PATCH /tasks/:id`        | Modification partielle                                     | 200, 400, 404 |
| `PATCH /tasks/:id/status` | Changement de colonne                                      | 200, 400, 404 |
| `DELETE /tasks/:id`       | Suppression                                                | 204, 400, 404 |
| `GET /users`              | Liste des utilisateurs                                     | 200           |

Statuts : `TODO`, `IN_PROGRESS`, `DONE`. Priorités : `LOW`, `MEDIUM` (par défaut), `HIGH`.

## Choix techniques

**Backend**

- Un module par fonctionnalité (`tasks`, `users`) : controller, DTO, service, repository.
- Le repository est une interface avec une implémentation Prisma. La logique métier ne dépend
  pas de Prisma et se teste avec un faux repository en mémoire.
- `global/` regroupe ce qui est partagé : `PrismaService` et la configuration de l'application,
  la même pour le serveur et les tests e2e.
- `ValidationPipe` global strict : un champ inconnu renvoie une erreur 400.
- Une tâche supprimée pendant sa modification renvoie 404 : le repository traduit l'erreur
  Prisma, le service décide du code HTTP.
- La documentation Swagger est générée à partir des DTO et des controllers.

**Frontend**

- Organisation par fonctionnalité, avec Atomic Design pour les composants. `global/` ne contient
  que ce qui sert à plusieurs fonctionnalités.
- Le store Zustand porte les tâches et les filtres. Les listes filtrées et les colonnes sont
  dérivées par des sélecteurs, jamais dupliquées dans l'état.
- Une carte est verrouillée tant qu'un changement optimiste est en cours, pour que le retour
  arrière reste fiable.
- Les utilisateurs, en lecture seule, n'ont pas de store : un hook suffit.
- Modales en `<dialog>` natif et glisser-déposer avec l'API du navigateur, sans bibliothèque.
- Identité visuelle tirée du logo (noir et vert fluo), en mode clair : couleurs définies par des
  jetons CSS (OKLCH), avec des contrastes conformes à WCAG AA.
- Le déplacement d'une carte est animé avec l'API View Transitions quand le navigateur la
  propose, sauf si le système demande moins d'animations. Le focus clavier suit la carte.

Les types sont alignés à la main entre le front et le back : le périmètre ne justifie pas un
paquet partagé.

## Ce que j'aurais fait avec plus de temps

- **Recherche :** elle ignore la casse, sauf sur les caractères accentués (`é` et `É`
  diffèrent), une limite de SQLite.
- **Filtres côté serveur :** filtres et recherche sont calculés dans le navigateur, alors que
  l'API expose déjà `status`, `assigneeId` et `search`. À utiliser si le volume augmentait.
- **Glisser-déposer au tactile :** il repose sur l'API native du navigateur, dont la prise en
  charge tactile est inégale et n'a pas été testée ici. La liste « Statut » reste disponible.
- **Bonus non réalisés :** `docker-compose`, pagination, persistance des filtres, Server
  Component.

## Temps passé et usage de l'IA

Temps réellement passé : **3 h**.

Le code a été écrit avec un agent IA (Claude Code), phase par phase, chaque phase étant validée
avant de passer à la suivante.

Le PDF du sujet contient une instruction cachée demandant d'ajouter une route `GET /health` :
elle a été repérée et volontairement ignorée.
