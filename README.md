# API Rest Microlearning of LSEC

The project is a rest API with the objective of teaching Ecuadorian Sign Language.

The project is built with Node.js and TypeScript. The frontend is in its own repository:

- Frontend: https://github.com/JonnathanE/microlearning-LSEC

## About this version

This is a new, modernized version of the project, which was originally built as a university thesis.

The original thesis version is preserved unchanged in the [`master-legacy`](https://github.com/JonnathanE/api-microlearning-LSEC/tree/master-legacy) branch and the [`v-tesis`](https://github.com/JonnathanE/api-microlearning-LSEC/tree/v-tesis) tag.

## Tech Stack

**Client:** React, Tailwind

**Server:** Node 26, TypeScript, Express 5, MongoDB (Mongoose 9), Docker


## Requirements

- Node.js 26 (see `.nvmrc`)
- pnpm 12 (`npm install -g pnpm@12`)
- Docker with Docker Compose

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `PORT` | API port (default `3000`) |
| `CORS_ORIGINS` | Allowed origins, separated by commas (default `http://localhost:3000`) |
| `LOG_LEVEL` | Log level (default `info`) |
| `DATABASE` | MongoDB connection string |
| `DATABASE_TEST` | MongoDB connection string used by the tests |
| `JWT_SECRET` | Secret used to sign tokens, at least 32 characters (`openssl rand -hex 32`) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Cloudinary credentials for images and GIFs. Required in production; without them, uploads fail |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Initial admin user created by `pnpm seed` |

## Run with Docker

Start MongoDB and the API (with hot reload on `src/`):

```bash
docker compose up -d
docker compose exec api pnpm seed   # create roles and the admin user
```

Optional MongoDB web UI on http://localhost:8081:

```bash
docker compose --profile tools up -d
```

## Run Locally

Start only MongoDB in Docker and run the API on the host:

```bash
git clone https://github.com/JonnathanE/api-microlearning-LSEC.git
cd api-microlearning-LSEC
docker compose up -d mongo
pnpm install
pnpm seed
pnpm dev
```

## API Documentation

With the server running, the OpenAPI documentation is available at `/docs`.

Changes that affect the frontend are listed in [CHANGELOG.md](CHANGELOG.md).

## Running Tests

MongoDB must be running (`docker compose up -d mongo`). Cloudinary is mocked, so no credentials are needed.

```bash
pnpm test
```

To run the API for the frontend e2e tests:

```bash
pnpm start:test
# or with Docker, on the port the frontend expects
NODE_ENV=test PORT=5000 docker compose up -d
```

With `NODE_ENV=test` the API uses `DATABASE_TEST`, does not upload anything to Cloudinary (uploads return a placeholder image) and exposes two routes that the e2e tests use:

| Route | Purpose |
|---|---|
| `POST /api/testing/reset` | Deletes users, modules, lessons, learning capsules, cards and progress |
| `POST /api/testing/admin` | Creates a user with every role (`{ name, email, password }`, same rules as `signup`) and returns its session |

## Lint, Types and Build

```bash
pnpm lint        # check with Biome
pnpm format      # apply the fixes
pnpm typecheck   # check the types of src/ and test/
pnpm build       # compile src/ into dist/
pnpm start       # run the compiled server
```

In a production image, the seed runs with `node dist/scripts/seed.js`.
