# todo-app

## Local Setup

Setup instructions for a working version of the app locally.

### Prerequisites

- Docker
- Ports 5432, 3000, and 5173 available

In the root directory of the project

```
docker compose build
docker compose up
```

1. A PG database called todo-app will spin up on `localhost:5432` with admin:password credentials.

2. Migrations will be applied to the database to create the todos table.

3. The backend will run on `localhost:3000`.

4. The frontend will be served by nginx and be available at `localhost:5173`.

## Dev Initial Setup

Setup instructions for development workflows.

### Database

Run the following from the [./scripts](./scripts)

#### Start

```
./scripts/./run-postgres.sh
```

#### Stop

```
./scripts/./stop-postgres.sh
```

### Backend

```
cd backend/
pnpm install
cp .env.example .env
```

Fill out the DATABASE_URL in .env

Generate migrations (Only necessary during initial setup or after changes to the schema)

```
pnpm run db:generate
```

Run the dev server

```
pnpm run start:dev
```

### Frontend

```
cd frontend/
pnpm install
pnpm run start dev
```
