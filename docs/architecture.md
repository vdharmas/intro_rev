# Architecture

## Applications

### Public app (`app/`)

The Next.js App Router site renders published portfolio content fetched from GraphQL. Public pages never access PostgreSQL.

- `(site)/layout.tsx` fetches the site shell: profile, navigation, and site settings.
- `(site)/page.tsx` fetches the complete published portfolio.
- `(site)/work/[slug]/page.tsx` fetches one published project and its next project.
- `sitemap.ts` and project metadata use published route data.
- `/preview` renders protected saved drafts and receives unsaved form updates from the CMS.
- `/api/revalidate` accepts only requests carrying the shared revalidation secret.

The public app renders on a 300-second fallback revalidation window. Successful CMS mutations also trigger immediate tag/path invalidation.

### API (`api/`)

A spec-compliant `graphql-http` handler runs at `/graphql`; `/health` checks database readiness.

- The HTTP layer is framework-light and supports the Node 20 minimum runtime.
- SDL is merged from `api/src/model/**/*.graphql`.
- Domain access modules own Prisma queries and mapping.
- Resolver modules authorize and delegate.
- Public and admin queries are separate fields. Public fields filter by publication status; `adminPortfolio` requires a valid session.
- Production introspection is disabled.

### CMS (`cms/`)

The CMS is a separate Next.js application with its own CoreUI and visual language.

- Protected routes live under `(protected)`.
- Server actions call GraphQL with the opaque admin token from the CMS cookie.
- The browser never talks to administrative GraphQL fields.
- Media uploads use a signed S3 `PUT` followed by a completion mutation that verifies and normalizes the object.
- Every editor uses one shared shell and three tabs: Content, Settings, Preview.

## Authentication

1. `loginAdmin` receives a normalized email and password.
2. The password is verified against a scrypt hash.
3. A random 256-bit opaque token is generated.
4. Only its SHA-256 hash is stored in `AdminSession`.
5. The CMS server action stores the raw token in an `HttpOnly`, `SameSite=Strict` cookie. It is `Secure` in production.
6. Every server action creates an API client with `Authorization: Bearer <token>`.
7. API context hashes the token, loads the session, checks expiry, and exposes only `{ id, email }` as the admin.
8. Logout deletes the session. Password rotation through `admin:create` deletes every session for that admin.

Login attempts are throttled in memory per normalized email. Expired sessions and preview grants are cleaned periodically.

## Publishing

Collections use `DRAFT` and `PUBLISHED` statuses.

- New content is always created as a draft.
- Publishing sets `publishedAt` if it has never been set.
- Unpublishing changes only the status; `publishedAt` remains a record that the slug has been public.
- Published slugs cannot be changed.
- Public queries include only published rows.
- Profile, section copy, and site settings update live immediately.
- Updates use `expectedUpdatedAt` for optimistic concurrency; stale saves return `CONFLICT`.
- Reordering sends the full ordered ID list and runs transactionally.

## Cache invalidation

After a successful content mutation, the API posts to the app’s revalidation route.

- Route: `POST /api/revalidate`
- Header: `Authorization: Bearer <REVALIDATION_SECRET>`
- Effects: `revalidateTag("portfolio", "max")`, root layout, all project pages, sitemap, and Open Graph image.

Revalidation failure is logged but does not undo the database commit. The app’s 300-second revalidation window is the fallback.

## Preview architecture

Saved preview:

1. The CMS asks the API for a 15-minute `PreviewGrant`.
2. Only its token hash is stored.
3. The preview iframe opens `/preview?token=...`.
4. The app server calls `previewPortfolio(token)`, which includes saved drafts.
5. The iframe is `dynamic = "force-dynamic"` and contains noindex metadata.

Modified preview:

- The CMS owns current form state.
- A versioned `postMessage` sends only a typed `PreviewChange`.
- The iframe validates the CMS origin and message channel, applies `applyPreviewChange` to its initial saved snapshot, and renders the actual public components.
- Switching to Saved sends a reset message.
- Unsaved data never reaches PostgreSQL.
- Navigation links inside the preview are intercepted so preview state cannot be lost.

The shared contract and pure merge logic live in `packages/preview-contract`.

## Media

Upload sequence:

1. `createMediaUpload` validates MIME/size and returns a signed S3 URL.
2. Browser uploads directly to S3 using the returned headers.
3. `completeMediaUpload` checks S3 metadata, downloads within the 15 MB limit, rejects animated images, rotates and resizes to at most 2400px, and writes optimized WebP.
4. The media asset becomes `READY`.
5. Content may reference only `READY` media.

Used media cannot be deleted. Deletion moves through `DELETING` and removes the S3 object before removing the database row.

## Fixed structure

The seven homepage section keys and their page order are structural. CMS users can edit labels, copy, actions, and desktop navigation inclusion; they cannot create a new section type. Adding a section requires coordinated frontend, navigation, accessibility, and CMS changes.
