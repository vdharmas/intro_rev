# Agent instructions

These rules apply to the whole repository. Package-specific guidance in `app/AGENTS.md` and `cms/AGENTS.md` adds to them where it does not conflict.

## Read first

Before changing code:

1. Read this file, the relevant package `AGENTS.md`, and the relevant guide in `docs/`.
2. Search for an existing model, resolver, helper, CoreUI primitive, or component with the same responsibility.
3. Reuse or extend it. Do not create a near-duplicate abstraction.
4. Follow the approved plan and keep the public site, CMS, and API runnable at every phase boundary.

## Architecture

```text
app (public Next.js) ─┐
cms (protected Next.js) ├── GraphQL ──> api ──> PostgreSQL
                       │                  └──> S3-compatible media
                       └── signed upload ─────> S3
```

Package boundaries:

- `/app` owns public presentation and server-side public GraphQL reads.
- `/cms` owns protected editorial UI and server actions. The browser never receives an API admin token.
- `/api` owns authentication, authorization, validation, persistence, media processing, publication rules, and cache revalidation.
- `/packages/preview-contract` contains only shared UI contracts and pure preview merge functions.
- Public and CMS apps must not query PostgreSQL directly.
- Never expose secrets through client components, `NEXT_PUBLIC_*` variables, or committed files.

## API structure

All API code lives in `api/src`:

```text
api/src/model/       Prisma schema, GraphQL SDL, generated types, domain access modules
api/src/resolvers/   Thin per-domain resolver modules and composed index
api/src/helpers/     Reusable auth, validation, media, reorder, error, and seed logic
api/src/config/      Environment parsing
api/src/scripts/     Seed and admin command-line scripts
api/src/tests/       API unit tests
```

For each content domain, keep this shape:

```text
api/src/model/<domain>.graphql
api/src/model/<domain>.model.ts
api/src/resolvers/<domain>.resolver.ts
```

Resolvers authorize and delegate. Validation, Prisma access, mapping, and reusable behavior belong in `model` or `helpers`, not in resolver bodies.

## Schema-first rules

- `.graphql` SDL is the only API schema authority. Do not create a code-first GraphQL schema.
- Change SDL before application code.
- Run `npm run codegen` after SDL or GraphQL document changes.
- Never hand-edit `*/src/graphql/generated/**` or `api/src/model/generated/**`.
- App and CMS operations stay in `.graphql` files.
- Prisma schema changes require a new migration; never mutate an applied migration.

## Publishing and content

- Public queries include `PUBLISHED` content only.
- Drafts, unpublished content, and unpublished relations must not leak through navigation, metadata, next-project selection, sitemap, or preview-independent queries.
- Section keys `TOP`, `ABOUT`, `WORK`, `EXPERTISE`, `LAB`, `LIFE`, and `CONTACT` are structural. Do not add or remove one without changing the public page, navigation, accessibility, and design together.
- Published slugs are immutable. New content starts as a draft.
- Profile, site settings, and section copy update immediately and trigger public cache invalidation.
- Saving a mutation must not fail merely because the frontend revalidation webhook is unavailable.
- Metadata and sitemap content must use the same published source as the page.

## Media

- Media is stored in S3-compatible storage and normalized to WebP.
- Accepted uploads: JPEG, PNG, WebP, AVIF; maximum 15 MB.
- Do not accept arbitrary SVG uploads or trust client MIME types.
- Alt text is required.
- Deleting media in use must be blocked.
- Keep `app/assets/ATTRIBUTION.md` and `app/assets/assets.manifest.json` accurate for source assets.
- Source artwork stays in `app/assets`; runtime media URLs come from the media API.

## Authentication and preview

- Admin passwords use scrypt and opaque database sessions.
- Never return a password hash from GraphQL.
- Every admin query and mutation calls the authorization guard.
- CMS sessions use `HttpOnly`, `Secure` in production, `SameSite=Strict` cookies.
- Preview grants are short-lived, hashed in the database, and scoped. Preview routes are `no-store`, `noindex`, and frameable only by the configured CMS origin.
- Unsaved preview update messages validate origin, iframe source, channel, and version. They must not write to the database.

## CMS design and components

- Use the `studio` daisyUI theme and `cms/STYLEGUIDE.md`.
- Keep the interface light, warm, and editorial. Use the yellow-green-blue spectrum as one deliberate accent, not a wash.
- Keep the shared shell and editor layout consistent across content types.
- The Preview tab is always last.
- Dependency direction:

```text
cms routes -> cms components -> cms coreui
components -> coreui/lib/graphql types
coreui -> lib/types only
```

- CoreUI is stateless and hook-free: no fetching, context, effects, or browser APIs.
- Search CoreUI and components before adding anything.
- Do not create duplicate buttons, cards, badges, inputs, tabs, alerts, or media frames.
- Domain forms provide fields to shared editor components; they do not rebuild the shell, save bar, publishing controls, or preview.
- Do not import visual components from `/app` into `/cms`; the two surfaces have different design responsibilities. Share only pure contracts.

## Naming

- Use descriptive `camelCase` values and functions.
- Use `PascalCase` React components and TypeScript types.
- Use `kebab-case` file names.
- Booleans start with `is`, `has`, `should`, or `can`.
- No abbreviations or single-letter identifiers.
- Comments explain non-obvious constraints or units.

Do not rename existing identifiers merely to satisfy style rules.

## Verification

Run the relevant checks before declaring work complete:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

Requirements for meaningful verification:

- Docker/PostgreSQL/S3 must be running for migrations, seeding, integration, and public-app builds.
- Run `codegen` and Prisma generation after schema changes.
- Test public draft isolation and admin authorization after changing queries.
- Test desktop, mobile, keyboard, reduced motion, and 320px layouts after UI changes.
- Never state a check passed unless it was run successfully.
- Report unavailable services or unverified paths plainly.

## Repository hygiene

- Do not commit generated caches, env files, database volumes, or uploaded media.
- Do not commit, push, or open a pull request unless explicitly asked.
- Keep documentation synchronized with commands, structure, and behavior.
