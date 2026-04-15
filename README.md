# Fullstack Playground

A monorepo with multiple fullstack stacks sharing the same PostgreSQL database. Built to explore different approaches to the same problem — Express vs NestJS on the backend, Next.js vs Vite on the frontend.

## Architecture

```
apps/
  api-express/    Express + TypeScript      :3001
  api-nestjs/     NestJS + TypeScript       :3002
  web-nextjs/     Next.js + Tailwind CSS    :3000
  web-vite/       Vite + React + Tailwind   :8080

database/
  migrations/     Raw SQL migrations        PostgreSQL 16
```

Both APIs expose the same endpoints and connect to the same database. Both frontends consume the Express API and render a task management interface.

## Getting Started

### Option 1: Docker (recommended)

Everything runs in containers — no need to install Node.js locally.

```bash
git clone https://github.com/Rahgomes/fullstack-playground.git
cd fullstack-playground
cp .env.example .env
docker compose up -d
```

That's it. The database is automatically created with seed data.

| Service       | URL                        |
|---------------|----------------------------|
| Express API   | http://localhost:3001      |
| NestJS API    | http://localhost:3002      |
| Next.js App   | http://localhost:3000      |
| Vite App      | http://localhost:8080      |
| PostgreSQL    | localhost:5432             |

Default database credentials (local-only, safe for development):

```
Host: localhost | Port: 5432 | User: playground | Password: playground123 | Database: playground
```

You can connect using any PostgreSQL client (pgAdmin, DBeaver, VS Code extension, etc.).

To stop everything:

```bash
docker compose down
```

### Option 2: Local Development

Prerequisites: Node.js 20+, Docker (for PostgreSQL only).

```bash
# 1. Start the database
docker compose up postgres -d

# 2. Pick a backend (open a new terminal)
cd apps/api-express
npm install
npm run dev          # runs on :3001

# 3. Pick a frontend (open another terminal)
cd apps/web-nextjs
npm install
npm run dev          # runs on :3000
```

## API Endpoints

All routes are prefixed with `/api`. Both Express and NestJS expose identical endpoints.

### Tasks

```
GET    /api/tasks              List all (filters: ?status=todo&priority=high)
GET    /api/tasks/:id          Get one
POST   /api/tasks              Create   { title, description?, status?, priority? }
PUT    /api/tasks/:id          Update   { title?, status?, priority?, ... }
DELETE /api/tasks/:id          Remove
```

### Users

```
GET    /api/users              List all
GET    /api/users/:id          Get one
POST   /api/users              Create   { name, email, role? }
PUT    /api/users/:id          Update   { name?, email?, role? }
DELETE /api/users/:id          Remove
```

### Projects

```
GET    /api/projects           List all (includes owner name)
GET    /api/projects/:id       Get one (includes project tasks)
POST   /api/projects           Create   { name, description?, owner_id? }
PUT    /api/projects/:id       Update   { name?, description?, status? }
DELETE /api/projects/:id       Remove
```

### Health Check

```
GET    /health                 { status, service, timestamp }
```

## Database Schema

Three related tables with foreign keys, indexes, and seed data:

- **users** — id, name, email, role (admin/member/viewer)
- **projects** — id, name, description, owner_id (FK users), status
- **tasks** — id, title, description, status, priority, project_id (FK projects), assignee_id (FK users), due_date

See `database/migrations/001_initial.sql` for the full schema.

## Project Structure

### Express API (`apps/api-express/`)

Follows a layered architecture with clear separation of concerns:

```
src/
  server.ts                 App entry point, middleware setup
  db.ts                     Database connection pool
  types/index.ts            Shared TypeScript interfaces and DTOs
  errors/app-error.ts       Custom error class with factory methods
  middleware/
    error-handler.ts        Centralized error handling
    async-handler.ts        Async wrapper to avoid try/catch boilerplate
  repositories/
    task.repository.ts      Data access layer (SQL queries)
    user.repository.ts
    project.repository.ts
  routes/
    tasks.ts                Route handlers (thin controllers)
    users.ts
    projects.ts
```

### NestJS API (`apps/api-nestjs/`)

Standard NestJS modular architecture:

```
src/
  main.ts                   Bootstrap
  app.module.ts             Root module
  database/                 Global database module + service
  tasks/                    Module, Controller, Service
  users/                    Module, Controller, Service
  projects/                 Module, Controller, Service
```

### Frontends

Both `web-nextjs` and `web-vite` render a task management dashboard that creates, updates, and deletes tasks through the Express API.

## Docker

Each app has a multi-stage Dockerfile:

- **api-express** / **api-nestjs**: Build with TypeScript, run only production dependencies
- **web-nextjs**: Standalone Next.js output
- **web-vite**: Static build served by Nginx

Port conflicts? Override via `.env`:

```env
EXPRESS_PORT=4001
NEXTJS_PORT=4000
```

## Tech Stack

- **TypeScript** across all apps
- **Express** / **NestJS** — two approaches to the same REST API
- **Next.js** / **Vite + React** — SSR vs SPA
- **PostgreSQL 16** — relational database with raw SQL (no ORM)
- **Docker** — multi-stage builds, Compose orchestration
- **Tailwind CSS** — utility-first styling
- **Azure Pipelines** — CI configuration (`azure-pipelines.yml`)

## CI/CD

The `azure-pipelines.yml` runs lint, build, and tests for each app in parallel on every push to `main`.
