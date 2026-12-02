# Development guide

## Workspaces

```text
app/                       @portfolio/app
api/                       @portfolio/api
cms/                       @portfolio/cms
packages/preview-contract/ @portfolio/preview-contract
```

Install once from the repository root. Do not create nested lockfiles.

## Initial setup

```bash
npm install
cp api/.env.example api/.env
cp app/.env.example app/.env
cp cms/.env.example cms/.env
docker compose up -d
npm run db:generate
npm run db:migrate
npm run codegen
npm run db:seed
npm run admin:create
npm run dev
```

## Adding a content type

1. Add the Prisma model and enums to `api/src/model/schema.prisma`.
2. Create a new migration with `npm run db:migrate`.
3. Run `npm run db:generate`.
4. Add SDL in `api/src/model/<domain>.graphql`.
5. Add data access and validation in `api/src/model/<domain>.model.ts`.
6. Add a thin resolver in `api/src/resolvers/<domain>.resolver.ts` and compose it in `resolvers/index.ts`.
7. Add the domain to `Portfolio`/`adminPortfolio` mapping where appropriate.
8. Add CMS operations in `cms/src/graphql/<domain>.graphql`.
9. Add CMS server actions and a domain form using `EditorShell`, `FormSection`, field components, and `PreviewPanel`.
10. Add the shared preview union variant in `packages/preview-contract` only if the content must render live in the public preview.
11. Run `npm run codegen`, typecheck, lint, tests, and builds.

Do not implement resolvers around a code-first schema. SDL comes first.

## Changing GraphQL

- Edit `.graphql` files, then run `npm run codegen`.
- Never edit generated files in `api/src/model/generated` or app/CMS `src/graphql/generated`.
- Keep operations in app/CMS `.graphql` files; generated SDK methods use the operation name.
- Public and admin authorization boundaries must remain separate.
- Add new admin fields to the authorization tests where relevant.

## Changing Prisma

```bash
npm run db:migrate
npm run db:generate
npm run codegen
```

- Never edit applied migrations.
- Use production deployment with `npm run db:deploy`, not `migrate dev`.
- For local database resets, remove the Docker volume only when data loss is intended.

## CMS CoreUI rules

Search before creating a primitive:

```text
cms/src/coreui
cms/src/components
```

CoreUI must be stateless, hook-free, presentational, and reusable. Components may own state, effects, form behavior, and data actions.

Shared editor responsibilities:

- `EditorShell` owns tabs, save status, unsaved warning, publish/delete controls, and the final Preview tab.
- `FormSection` owns editor card structure.
- `MediaField`, `GalleryField`, `StringArrayField`, and core field components own repeated input behavior.
- `CollectionPage` and `CollectionBrowser` own list layout, filtering, and ordering.
- `PreviewPanel` owns grant creation, iframe messages, viewport controls, and Modified/Saved switching.

Do not duplicate any of these in a domain form.

## CMS visual rules

Read `cms/STYLEGUIDE.md`.

- Light `studio` theme
- Warm off-white canvas
- One yellow → green → blue spectrum accent
- Rounded composition, not a grid of uniform square cards
- Manrope for utility and Instrument Serif for editorial emphasis
- Accessible focus, contrast, keyboard behavior, reduced motion, and mobile layout

## Public app data rules

- All content comes from GraphQL; there is no runtime seed fallback.
- Public UI types come from `@portfolio/preview-contract` through `app/src/types/portfolio.ts`.
- Map GraphQL DTOs in `app/src/lib/portfolio.ts`.
- Components receive data through props; section components do not import content modules.
- Missing required sections, unavailable API, or invalid content are real errors, not silently replaced content.
- Empty published collections must render a deliberate empty state.

## Preview changes

1. Update the shared content union in `packages/preview-contract/src/content.ts` if needed.
2. Add or extend a `PreviewChange` variant in `change.ts`.
3. Update CMS form preview adapters in `cms/src/lib/preview-mappers.ts`.
4. Ensure the public preview applies the change through `applyPreviewChange`.
5. Never write unsaved preview messages to PostgreSQL.
6. Validate origin, iframe window, channel, and version on the public side.

## Tests

```bash
npm run test
npm run test:e2e
```

- API tests cover auth, validation, publication boundaries, and media restrictions.
- App unit tests cover DTO mapping and UI contracts.
- Preview contract tests cover pure merge behavior and message validation.
- E2E tests require the full stack and Docker services.
- Target approximately 70% line coverage for new logic.

## Verification checklist

- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build` with API and S3 available
- `npm run test:e2e` with the full stack
- Draft content absent from public pages, metadata, sitemap, and next-project links
- Admin access blocked without a valid session
- Preview Modified updates without saving; Saved reflects the last save
- Keyboard, mobile, 320px, and reduced-motion checks
