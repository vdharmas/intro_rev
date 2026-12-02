# Portfolio platform

A three-application portfolio platform:

- `app/` — public Next.js portfolio
- `api/` — Node.js, schema-first GraphQL, Prisma, PostgreSQL, and S3 media
- `cms/` — custom Next.js studio with a light daisyUI theme and live preview

## Requirements

- Node.js 22 LTS recommended; minimum supported version is `20.20.0`
- npm 10+
- Docker Desktop or Docker Engine with Compose

## First run

```bash
npm install
```

Create the local environment files:

```bash
cp api/.env.example api/.env
cp app/.env.example app/.env
cp cms/.env.example cms/.env
```

Replace `REVALIDATION_SECRET` in `api/.env` and `app/.env` with the same random value before using publishing in development.

Start PostgreSQL and RustFS (S3-compatible storage):

```bash
docker compose up -d
```

Prepare the application:

```bash
npm run db:generate
npm run db:migrate
npm run codegen
npm run storage:setup
npm run db:seed
npm run admin:create
```

`db:seed` uploads the existing licensed source images to the configured S3 bucket. `admin:create` prompts for an email and a password of at least 12 characters. It can be run again to rotate the password and invalidate existing sessions.

Start all three applications:

```bash
npm run dev
```

| Service | URL |
| --- | --- |
| Public portfolio | http://localhost:3000 |
| GraphQL API | http://localhost:4000/graphql |
| CMS | http://localhost:3001 |
| RustFS console | http://localhost:9001 |

## Common commands

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run codegen
npm run db:generate
npm run db:migrate
npm run db:deploy
npm run db:seed
npm run admin:create
```

Use package-specific commands through npm workspaces when needed:

```bash
npm run dev -w @portfolio/api
npm run dev -w @portfolio/cms
npm run dev -w @portfolio/app
```

## Documentation

- [`docs/architecture.md`](docs/architecture.md) — packages, request flow, authentication, publishing, and preview
- [`docs/content-model.md`](docs/content-model.md) — Prisma and GraphQL model reference
- [`docs/development.md`](docs/development.md) — schema-first workflow, migrations, CoreUI, and tests
- [`docs/deployment.md`](docs/deployment.md) — production environment, S3/CDN, migrations, and build order
- [`AGENTS.md`](AGENTS.md) — mandatory instructions for agents working in this repository

## Local troubleshooting

- If seeded content appears stale after restarting or reseeding locally, stop the app process and remove `app/.next` before starting again. Next’s local fetch cache can retain the previous GraphQL response.
- If images fail with “private IP” in local development, confirm `S3_PUBLIC_BASE_URL` uses `localhost`/`127.0.0.1`. The Next config enables local image IPs only for those development hosts.
- RustFS local credentials are `rustfsadmin` / `rustfsadmin` unless changed in `.env`. Run `npm run storage:setup` once to create the public media bucket and CORS policy.
- If Prisma generation fails with `EPERM` on Windows, stop the running API process and rerun `npm run db:generate`.

## Production build

The API and S3 configuration must be available while the public app builds, because published routes are prerendered:

```bash
npm run build
npm run start -w @portfolio/api
npm run start -w @portfolio/cms
npm run start -w @portfolio/app
```

Do not use the seed credentials or local RustFS keys in production.
