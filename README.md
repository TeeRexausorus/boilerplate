## 🚀 Stack technique

- **Frontend**: React 18 + TypeScript + Vite + Vanilla Extract
- **Backend**: Node.js + Express + TypeScript + JSON-RPC
- **Database**: PostgreSQL 16
- **Testing**: Vitest + Testing Library + Playwright (E2E)
- **Storybook**: Documentation des composants UI
- **Tools**: ESLint + Prettier
- **Infra**: Docker + Docker Compose

## 🌐 Accès aux services

Une fois démarré, les services sont accessibles sur :

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Storybook**: http://localhost:6006
- **PostgreSQL**: localhost:5432 (user: `user`, pass: `pass`, db: `testdb`)

## 🏗️ Architecture

```
┌─────────────┐      ┌─────────────┐      ┌──────────────┐
│   Frontend  │─────▶│   Backend   │─────▶│  PostgreSQL  │
│  React+Vite │JSON- │Express+CORS │ Pool │   Database   │
│    :5173    │ RPC  │    :3001    │      │    :5432     │
└─────────────┘      └─────────────┘      └──────────────┘
       │
       │
       ▼
┌─────────────┐
│  Storybook  │
│    :6006    │
└─────────────┘
```

## 🛠️ Scripts disponibles

### Développement

```bash
npm run dev              # Démarrer tous les services
npm run dev:build        # Rebuild et démarrer
npm run dev:down         # Arrêter les services
npm run dev:clean        # Arrêter et supprimer les volumes
```

### BDD

```bash
npm run db:migrate       # Rejoue toutes les migrations
```

### Tests & Qualité

```bash
npm test                 # Tests unitaires (frontend + backend)
npm run lint             # Linter le code
npm run format           # Formater le code
```

## Migrations SQL incrémentales

Chaque fichier SQL dans ce dossier est exécuté **une seule fois**, dans l'ordre alphabétique. Une table `schema_migrations` track les migrations déjà appliquées.

### Nommage des fichiers

Format : `XXX_description.sql` (XXX = numéro incrémental)

Exemples :

- `000_init.sql` - Table de tracking
- `001_init.sql` - Tables initiales

### Commandes utiles

```bash
# reset la BDD et applique les migrations manuellement
npm run db:migrate
```
