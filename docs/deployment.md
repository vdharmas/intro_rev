# Deployment

## Services

- PostgreSQL 16+
- Node.js 22 LTS
- S3-compatible object storage plus CDN/public base URL
- Public app process
- API process
- CMS process

Recommended origins:

```text
https://www.example.com      public app
https://studio.example.com   CMS
https://api.example.com      API
https://media.example.com    public media/CDN
```

## Environment

### API

```text
NODE_ENV=production
PORT=4000
DATABASE_URL=...
APP_ORIGIN=https://www.example.com
CMS_ORIGIN=https://studio.example.com
REVALIDATION_SECRET=<long-random-value>
APP_REVALIDATION_URL=https://www.example.com/api/revalidate
S3_ENDPOINT=...
S3_REGION=...
S3_BUCKET=...
S3_ACCESS_KEY_ID=...
S3_SECRET_ACCESS_KEY=...
S3_PUBLIC_BASE_URL=https://media.example.com
```

### Public app

```text
NEXT_PUBLIC_SITE_URL=https://www.example.com
API_URL=https://api.example.com/graphql
CMS_ORIGIN=https://studio.example.com
REVALIDATION_SECRET=<same-as-api>
S3_PUBLIC_BASE_URL=https://media.example.com
```

`S3_PUBLIC_BASE_URL` is read at build time for Next Image remote patterns.

### CMS

```text
API_URL=https://api.example.com/graphql
APP_URL=https://www.example.com
NEXT_PUBLIC_APP_URL=https://www.example.com
SESSION_COOKIE_NAME=portfolio_cms_session
S3_PUBLIC_BASE_URL=https://media.example.com
```

## Storage

- Use a private write path and public read/CDN delivery for portfolio media.
- Local Docker uses RustFS. Run `npm run storage:setup` once to create the bucket, public read policy, and CORS.
- Production may use any S3-compatible provider. Configure CORS to allow `PUT` from the CMS origin and `GET`/`HEAD` from the public origin.
- Allow `Content-Type` and expose `ETag`.
- Keep bucket listing private.
- Do not accept SVG or animated uploads.
- Configure lifecycle cleanup for abandoned `PENDING` objects if uploads can be interrupted.
- Keep the CDN hostname exact in both Next configs; changing it requires rebuilding both Next apps.
- Next Image blocks private IP origins unless explicitly allowed. The app enables this only when the media hostname is `localhost`, `127.0.0.1`, or `::1` for local development. Production must use a public CDN hostname.

## Database

Apply migrations before starting the new API:

```bash
npm run db:deploy
```

Create the first admin interactively or through a one-off task:

```bash
npm run admin:create
```

Never ship a default password. Rotating the password revokes existing sessions.

## Build and release order

1. Provision database and S3/CDN.
2. Run `npm ci`.
3. Generate Prisma client: `npm run db:generate`.
4. Run codegen: `npm run codegen`.
5. Apply migrations: `npm run db:deploy`.
6. Deploy/start API and verify `/health`.
7. Deploy CMS.
8. Build public app while API and S3 are reachable, because routes are prerendered.
9. Start/reload app.
10. Verify login, a harmless draft, preview, and noindex preview headers.

Run `npm run db:seed` only for a new non-production environment or explicitly requested demo data. The seed is idempotent but uploads replacement media objects.

## Caching

- Public app has a 300-second fallback revalidation.
- API publishes trigger `/api/revalidate` with the shared secret.
- A webhook failure does not roll back content; the fallback eventually refreshes pages.
- Do not expose the revalidation route without the secret.
- Keep API and app clocks reasonably synchronized.

## Security checklist

- HTTPS on every origin
- `Secure`, `HttpOnly`, `SameSite=Strict` CMS session cookie
- GraphQL introspection disabled in production
- API CORS restricted to app/CMS origins
- No admin token in browser-readable storage
- Preview links expire after 15 minutes
- Preview responses are `no-store` and `noindex`
- Media in use cannot be deleted
- Secrets only in deployment environment variables
- Database backups and restore drill
- Rate limiting/edge protection for `/graphql`
- Dependency audit reviewed before release

## Health and observability

- API readiness: `GET /health` returns `200` only when the database responds.
- Log revalidation failures and media-processing failures.
- Alert on API 5xx rate, database saturation, S3 failures, and repeated login throttles.
- Cleanup runs every 30 minutes for expired sessions and preview grants.
- Consider moving login throttling to shared edge/Redis infrastructure when running multiple API instances.
