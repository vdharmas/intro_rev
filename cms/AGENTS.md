# CMS build rules

Read the repository root `AGENTS.md` and `docs/development.md` first. These rules apply to `cms/`.

## Commands

From the repository root:

```text
npm run dev -w @portfolio/cms
npm run lint -w @portfolio/cms
npm run typecheck -w @portfolio/cms
npm run test -w @portfolio/cms
npm run build -w @portfolio/cms
npm run codegen -w @portfolio/cms
```

The CMS requires the API and an authenticated admin session for protected routes.

## Directory ownership

```text
cms/src/app/          App Router routes and route groups
cms/src/coreui/       Stateless visual primitives
cms/src/components/   Composed editorial UI and interaction
cms/src/actions/      Server-only authenticated GraphQL actions
cms/src/graphql/      Authored GraphQL operations and generated client types
cms/src/lib/          Server clients, session helpers, mappers, and shared UI helpers
cms/src/tests/        CMS unit tests
```

Dependency direction:

```text
app routes -> components -> coreui
components -> coreui/lib/types
coreui -> lib/types only
```

`coreui` must never import from `components`, `app`, server actions, GraphQL clients, or database code.

Do not import visual components from `/app`. Reuse pure contracts from `@portfolio/preview-contract` only.

## CoreUI

CoreUI primitives are:

- Stateless and hook-free
- Free of data fetching, server actions, context, browser APIs, and effects
- Semantic, accessible HTML with reusable props and variants
- Usable from Server Components

Before adding a primitive:

1. Search `src/coreui` and `src/components`.
2. Reuse an existing primitive.
3. Extend through props, variants, or composition.
4. Add a primitive only for a genuinely shared visual responsibility.

Never duplicate buttons, inputs, fields, cards, badges, tabs, alerts, empty states, icons, or media frames.

## Editor composition

Every content editor uses:

- `EditorShell` for header, tabs, save state, publication controls, unsaved warning, deletion, and Preview
- `FormSection` for consistent field grouping
- Shared field components for arrays, media, URLs, slugs, and standard inputs
- `CollectionPage`/`CollectionBrowser` for collection lists and ordering
- `PreviewPanel` for the final tab

Domain forms supply field values and preview changes. They do not recreate layout, save bars, tab behavior, publishing controls, or preview messaging.

Tabs are consistently:

1. Content
2. Settings
3. Preview

## Data and authentication

- All data access is server-side GraphQL.
- Client Components call server actions from `cms/src/actions`.
- Never expose the admin bearer token to Client Components.
- Never call administrative GraphQL directly from the browser.
- Keep all operations in `src/graphql/**/*.graphql` and regenerate types.
- Protected routes live under `(protected)` and use `dynamic = "force-dynamic"`.
- Failed authentication redirects to `/login`.

## Preview

- Preview is always the final tab.
- Modified renders unsaved form values.
- Saved renders the last persisted draft or published content.
- Unsaved changes never write to PostgreSQL.
- Saved previews use 15-minute server-issued grants.
- Allowed origins and iframe sources are validated.
- Only versioned `portfolio-preview` messages are accepted.
- New content with no saved version shows a deliberate empty Saved state.

## Design

Read `cms/STYLEGUIDE.md`. Key constraints:

- Light daisyUI `studio` theme only
- Warm ivory/green-white canvas
- One yellow → green → blue spectrum accent
- Rounded, asymmetric, editorial composition; not uniform square-card templates
- Manrope for controls and Instrument Serif for occasional editorial emphasis
- Visible focus, keyboard access, reduced motion, 320px support, and contrast compliance
- The shared layout stays stable across every content type

## Naming

- Descriptive `camelCase` values and functions
- `PascalCase` React components and TypeScript types
- `kebab-case` file names
- Booleans start with `is`, `has`, `should`, or `can`
- No abbreviations or single-letter identifiers

## Verification

Run lint, typecheck, tests, and build. With the full stack available, verify:

- Login and protected redirects
- Create/save/publish/unpublish/delete
- Ordering controls
- Media upload and in-use deletion block
- Modified preview updating without saving
- Saved preview remaining unchanged until save
- Public draft isolation
- Keyboard tabs and forms
- Mobile and 320px layouts
- Reduced motion

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
