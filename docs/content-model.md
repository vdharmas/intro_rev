# Content model

## Shared rules

- PostgreSQL is the only database.
- Prisma schema: `api/src/model/schema.prisma`.
- GraphQL SDL: `api/src/model/**/*.graphql`.
- Strings arrays are native PostgreSQL arrays.
- Collection status is `DRAFT` or `PUBLISHED`.
- Collection order uses `sortOrder` ascending, then `id` as a deterministic tie-breaker.
- Public content requires ready media.
- All public timestamps use the GraphQL `DateTime` scalar.

## Authentication

### AdminUser

`id`, unique normalized `email`, `passwordHash`, `lastLoginAt`, timestamps.

### AdminSession

`id`, unique hashed `tokenHash`, `userId`, `expiresAt`, `lastSeenAt`, `createdAt`.

### PreviewGrant

`id`, unique hashed `tokenHash`, `adminId`, `scope`, optional `contentId`, `expiresAt`, `lastUsedAt`, `createdAt`.

Scopes: `PORTFOLIO`, `PROJECT`.

## Singleton content

### Profile

Identity and homepage hero:

- `displayName`, `wordmark`, `title`
- `location`, `availability`, `email`, `practiceYear`
- `heroFirstLine`, `heroSecondLine`, `heroAccentLine`
- `heroIntroduction`, `biography`
- `disciplines`
- required `heroImage`
- ordered `socialLinks`

### SiteSettings

- `defaultTitle`, `titleTemplate`, `description`, `siteName`
- `openGraphTitle`, `openGraphDescription`
- `twitterTitle`, `twitterDescription`

### SectionContent

Fixed key: `TOP`, `ABOUT`, `WORK`, `EXPERTISE`, `LAB`, `LIFE`, `CONTACT`.

Fields:

- Chapter
- Desktop navigation label/description
- Mobile navigation label/description (separate so “About” can read “Profile” on mobile)
- Desktop navigation visibility and position
- Eyebrow, title, accent title, description
- Supporting and secondary title/text
- Primary and secondary action label/href
- Artwork label/text
- Footer text

Sections cannot be created or deleted through GraphQL.

## Collections

### Project

- `slug` (unique, immutable after first publication)
- `title`, `year`, `category`, `summary`, `role`
- `services`, `technologies`
- `challenge`, `approach`, `outcome`
- `liveUrl`, `sourceUrl`
- `seoTitle`, `seoDescription`
- `isFeatured`
- required cover image
- ordered gallery join rows
- status, publication date, order, timestamps

Gallery entries have an optional alt-text override.

### CreativeExperiment

- Stable slug such as `exp-001`
- `title`, `category`, `year`, `summary`
- `technologies`
- required image
- `demoUrl`, `sourceUrl`
- status, publication date, order, timestamps

### TechnologyGroup

- Unique slug
- `title`, `description`
- `technologies`
- status, publication date, order, timestamps

### Hobby

- Unique slug
- `title`, `description`
- required image
- status, publication date, order, timestamps

## MediaAsset

- Unique random `storageKey`
- Public URL, original filename, MIME type, byte size
- Width, height, required alt text
- Creator, source URL, license
- Processing status: `PENDING`, `READY`, `FAILED`, `DELETING`
- Timestamps

## GraphQL operations

### Public

- `siteShell`
- `portfolio`
- `projectPage(slug)`
- `projectRoutes`

### Admin

- `me`, `loginAdmin`, `logoutAdmin`
- `adminPortfolio`
- `adminMediaAssets`
- `updateProfile`, `updateSiteSettings`, `updateSection`
- Domain create/update/delete/publish/unpublish/reorder mutations
- Media upload/create/update/delete mutations
- `createPreviewGrant`

### Preview exchange

- `previewPortfolio(token)`
- `previewProject(token, slug)`

Preview queries require a valid short-lived grant and are never called by public pages.

## Error codes

- `BAD_USER_INPUT`
- `UNAUTHENTICATED`
- `NOT_FOUND`
- `CONFLICT`
- `INTERNAL_SERVER_ERROR`
