# Portfolio API

Node.js + TypeScript + schema-first GraphQL (`graphql-http`) + Prisma + PostgreSQL + S3-compatible media.

See the repository root [`README.md`](../README.md), [`AGENTS.md`](../AGENTS.md), and [`docs/development.md`](../docs/development.md).

```bash
npm run dev -w @portfolio/api
npm run codegen -w @portfolio/api
npm run db:migrate -w @portfolio/api
```

Health: `GET /health`

GraphQL: `POST /graphql`

Schema authority: `src/model/**/*.graphql`

Prisma schema: `src/model/schema.prisma`

Domain layout:

```text
src/model/<domain>.graphql
src/model/<domain>.model.ts
src/resolvers/<domain>.resolver.ts
src/helpers/
```
