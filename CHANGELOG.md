# Changelog

## [Unreleased]

### Documentation

- Freeze the accepted project screen and its interactions; document a source review and phased simplification proposal for the remaining user experience, with shared-dependency boundaries and acceptance criteria (#71). No application changes or deployment.

- Add the canonical handover for the isolated English family-holiday demo, including verified real AI duplicate detection, actor voting/reset evidence and private capture-access locations. No application code or deployment changes.

### Changed

- Default AI model is now **Claude Haiku 5.5** (`claude-haiku-5-5`). Sampling parameters are no longer sent (the model rejects them), thinking is explicitly off to keep the previous behavior, output caps are about 30% higher for the new tokenizer, refusals fall back like any other failure, and cost tracking uses the new rates. `ANTHROPIC_MODEL` still overrides the default and must be updated in each environment. Not deployed.

- Promote the DC-approved essential user experience and Opus-reviewed mobile/keyboard refinements to production; preserve the existing SQLite volume and SSO settings. All 22 public smoke checks pass; retain the prior image for rollback (#71, #73, #86). Earlier preview-only entries record their original scope.

- Polish only the essential preview after adversarial Opus 5.5 reviews: keyboard-safe logout, correct search autocomplete/Escape/stale-result handling, guest return context, bounded project summaries, recoverable account forms, predictable creation cancel and explicitly opted-in compact Projects pagination. Closed mobile charts no longer inherit desktop fades/hover hints. Production and project actions/data remain unchanged (#90).

- Compact mobile proposal headers into one row, retaining 44px vote/discussion/file targets and fixed consensus-chart height. Touch descriptions open on demand; desktop persistent previews remain (#89). Existing summary browser expectations change only for the approved mobile requirement.

- Retire local registration, passwords, magic links, verification/recovery, authentication emails and local credential settings. Sign-in enters SurCod SSO directly with a preserved project destination; existing accounts/roles/data remain and old sessions require one fresh SSO login (#87). Isolated test fixtures cannot run on public origins.

- Implement the approved essential user experience only on the isolated test host: Projects replaces Dashboard, account preferences replace duplicate content lists, SurCod SSO leads login, search removes retrieval controls, and project creation asks only for decision/context/deadline. Retain deliberate fallback login, admin authorization and frozen project interactions (#71, #74).
- Move production to `ideate.surcod.ro`, expose the separate synthetic test runtime at `test.ideate.surcod.ro`, and permanently redirect the legacy host preserving path/query. Existing production image and database are retained; SurCod portfolio links now target production directly.
- Align structured data and sitemap origin with configured `APP_URL`; omit the retired dashboard from the test sitemap. Correct static-asset smoke to check CSS/JS responses directly instead of blocking on unrelated failed service-worker installation (#72).

- Applied the approved forest/sage and clay decision palette across chart fills, vote controls, proposal creation, duplicate review and own chat messages. Shared light/dark tokens replace scattered green/red overrides; primary action text now follows the theme foreground (#85). Project surfaces and neutral borders integrate with the palette; chart geometry and error colors are preserved.

- Restore the visible sun/moon control in the floating navigation, with manual theme persistence and 44px mobile targets. Language remains in the account menu; the narrowest layouts show the brand symbol to preserve space.
- Add a light/dark palette review proposing calmer Pro/Contra fills, consistent semantic colors and readable primary-action text. DC approved the proposal, now implemented with shared theme-specific tokens.

- Apply the selected Convergence identity with the Dialog floating menu: vector logo, lowercase wordmark, matching favicon/install icons, shared desktop/mobile navigation and theme/language controls in the account menu. Remove duplicate project-return and mobile bottom navigation. Remove the Live Activity/polling panel while retaining background project updates.

- Vertically center proposal summary previews with symmetric spacing. Refine the new-idea drawer with a fixed submission footer, scrollable fields, a roomier editor and quieter initial-vote controls.

- Fix chat readability in both themes: dark text on green own messages, inherited Markdown colors, and a distinct gray background with a subtle border for received messages in light mode.

- Replace separate proposal consensus lines with proportional green/red card backgrounds following rounded corners. Charts keep the compact header height during previews and expansion, using a smooth 16px gradient into the details; expanded authors sit below the controls. Voting scale and independent controls are preserved.

- Replace the project summary with context on expansion, remove creation/update dates, and keep a single aligned participation footer. Use a solid project background and remove the visible proposal toolbar; sorting/filtering move into project actions and creation becomes a compact header icon.
- Keep the first proposal preview selected until mouse movement or keyboard focus selects another, retaining it outside the list. Remove disclosure arrows and add a hand cursor with a delayed elastic 4px decorative peek that does not reflow the list.

- Compact project deadlines into the participation footer and omit the active badge. Inactive or expired projects reduce contrast and hide voting, proposal creation and comment composition.
- Collapsed ideas show titles and votes, with a persistent selected summary preview and reduced-motion support. Expanded ideas place authors at the top right and reveal files in an independent attachment sheet. Guest proposal discussions now preserve the sign-in destination.

- Connected the authentication flow to SurCod SSO: Authorization Code with PKCE S256, verified-email identity linking, shared-project return destinations and public-origin redirects behind the reverse proxy. Existing email/password and magic-link authentication remain available.
- Added the public OIDC login build flag to container builds and an optional separate Next.js output directory for isolated test servers. Excluded SQLite files, backups and test build caches from the container build context.

- Refocused the primary experience on projects, AI summaries and voting: signed-in home now opens projects and SSO returns to the same landing route; dashboard and administration move to the account menu; global search opens on demand, including Ctrl/Cmd+K.
- Project cards show AI summaries and participation instead of creation dates and category lists. Project and shared-link pages show the decision summary and voting totals before proposals, with context behind an explicit disclosure.
- Idea cards reveal the complete selected AI summary and put votes outside the details trigger, avoiding nested interactive buttons. Authors, categories and full descriptions appear on expansion; attachments open separately. Vote and discussion targets are at least 44px.
- Export, editing and AI tools move into project actions; advanced filters and creation options are revealed intentionally. Reduced duplicate mobile navigation and nested main landmarks.
- Preserved the selected proposal sort instead of always overriding it with net-vote ranking on the client.
- Split the idea form into drawer, fields and duplicate-review components, each below 300 lines.
- Disabled the development status badge to keep local demo recordings focused on the application.
- Development assets use `no-store`, preventing a year-long cache from showing an outdated interface during design review; production keeps immutable asset caching.

### Fixed

- Provide native SQLite compilation tools in the Docker dependency stage when prebuilt downloads are unavailable (#81). Target the actual own-message container in the chat layout browser assertion instead of the enclosing app shell (#82).

- Correct the vote-bar browser test to inspect actual pro/contra widths instead of accidentally matching the disclosure icon (#77). Hold the AI loading mock until the spinner is asserted, removing a fixed-delay race (#78).

- Keep the projects filter panel inside the viewport on mobile, while retaining right alignment on desktop.

### Tests

- Updated always-visible summary expectations to match the compact-card requirements requested on 2026-10-03. Added keyboard/hover expansion, independent attachment, inactive voting and compact metadata coverage.

- Added an opt-in allowance for self-signed HTTPS certificates on isolated local browser test servers, so the production image can be tested with Secure cookies in Safari. Plain-HTTP production checks cannot authenticate Safari; assertions and production certificate verification remain unchanged.
- Moved safe-redirect tests to the shared auth utility import: exporting a helper from an App Router page is rejected by Next.js generated page types. The existing redirect assertions remain intact.

- Updated assertions that required always-visible exports, dashboard/admin links in primary navigation, author rows and vote gradients behind titles: those requirements were explicitly replaced by the decision-focused design requested on 2026-10-03. Existing functionality, RBAC and duplicate prevention remain under regression tests.
- Added tests for AI-summary precedence, intentional disclosure, project participation, simplified navigation, independent vote controls, form validation and duplicate review; added browser checks for voting in the initial viewport and the signed-in landing destination.
- Fixed the existing AI-detail test: the application already displayed details inside the suggestions dialog, while the test expected a separate dialog named after the idea. It now verifies the full content and return to the suggestion list.
- AI suggestion tests identify the named dialog after opening project actions, rather than assuming the first dialog in the DOM is the suggestion form.
- Made proposal-creation browser tests deterministic by mocking the similarity response: synthetic E2E titles were classified as duplicates by live or cached AI. Duplicate review retains separate coverage.
- Locale/theme browser tests now set cookies for the configured test origin; hardcoded localhost cookies were ignored when testing a separate development port.
- Fixed ambiguous search-test selectors: `/Keyword/i` also matched the description of the Smart option. The tests now match the start of each option name.

## [1.5.0] — 2026-05-20

### Sprint 73 — Project membership via share-link visit

Before this change, share links (`/p/<token>`) were strictly read-only. A logged-in admin (or member) who followed an invite-style share link landed on the public guest view and saw none of the contribution UI — no "Add proposal", no "Suggest with AI" — because that page never rendered those controls. The only way to contribute was to know the canonical `/projects/<id>` URL, which the share-link recipient typically did not have.

This sprint introduces **per-project membership**:

- **New table `project_members(project_id, user_id, joined_via, joined_at)`** with composite PK. Mirrored in `schema-pg.ts`. Migration `0040_sprint73_project_members.sql`.
- **`/p/<token>` auto-promotes any logged-in visitor** — `INSERT … ON CONFLICT DO NOTHING` into `project_members`, then 307 redirect to `/projects/<id>`. Guests still see the existing public read-only banner with sign-in CTA.
- **Per-project permission helper** in `src/lib/project-members.ts`: `canActOnProject(role, userId, projectId, permission)` returns `true` if the user has the global permission OR is a member of that specific project. Restricted to the project-scoped permissions `proposal:create`, `vote:cast`, `comment:create` — global-only permissions (`user:manage`, `project:manage_all`, etc.) are unaffected.
- **Server actions migrated off `withActionAuth`'s global `permission:` option** for proposal/vote/comment creation. They now resolve the relevant `projectId` (directly or via `resolveProposalProject`) and call `canActOnProject`. The `/api/proposals/submit-suggested` route is updated symmetrically. Deletion (`proposal:delete`) and admin-only paths remain global-role-only.
- **`addComment` restructured**: zod validation moved ahead of DB lookups so input-validation errors short-circuit before any query — cleaner code and stable test mocks.
- **Membership is persistent.** Even after the admin revokes the share token, a previously joined viewer keeps their write access to that project. Revoking is currently a manual DB delete from `project_members`; a dedicated UI to manage project members is out of scope for this patch.

### Compatibility

- Existing global roles continue to grant write access to all projects exactly as before — no behavior change for admin/manager/member users.
- Only `viewer`-rolled accounts that follow a share link gain new access, and only to that project.
- Schema is additive only; no destructive migrations.

## [1.4.2] — 2026-05-20

### AI summary prompt — silently ignore unfetchable URLs

When a proposal's description was (mostly) a URL — e.g. `www.war-zone.ro` for the Airsoft proposal on idea.sumont.co — Claude Haiku replied with a meta-disclaimer (*"I don't have access to external websites, so I cannot review the content at…"*) which was then persisted verbatim as the proposal's summary and shown to all users on the project page.

- `systemPrompt()` in `src/lib/ai.ts` now instructs the model to silently ignore URLs whose contents it cannot fetch and to summarize only from the surrounding textual context — and never to mention that it cannot browse / access links. If no surrounding text exists, the model is told to fall back to describing the input at face value rather than refusing.
- Single-line prompt change, applies to both `buildProposalSummary` and `generateProjectSummary` (both route through `generateSummaryFromText`).
- Existing proposals with the bad meta-summary are not auto-regenerated; clearing `proposals.summary` for affected rows would trigger fresh generation on next read (out of scope for this patch).

## [1.4.1] — 2026-05-20

### Sprint 72.1 — Duplicate-modal UX hardening

Goal: make accidental duplicates harder to create. After voting on an existing similar proposal, users were likely to reflex-click the prominent green "Add anyway" button on the right, which still created a duplicate.

- **Footer hierarchy inverted.** The primary green button on the right is now `Închide` (Close), and it becomes `✓ Am votat, mulțumesc` (Done — I voted) the moment the user casts a vote on any similar proposal in the modal. The drawer-closing path is the visually obvious one.
- **`Add my own` actions demoted to ghost buttons on the left**, tinted amber (Pro) / rose (Contra). Clearly available, no longer the gravitational center.
- **Inline confirmation step.** Clicking either "Add my own" no longer submits directly. The footer switches to an amber warning panel — *"None of the above matches your idea? Your proposal will be added with a Pro/Contra vote. Are you sure none of the existing similar proposals captures what you meant?"* — with `Înapoi` and `Da, adaugă` (amber, not green). Two intentional clicks required to create a duplicate.
- **Vote badge on cards.** After voting on an existing proposal in the modal, the hover-revealed vote buttons are replaced by a fixed badge `[✓ Pro]` (emerald) or `[✓ Contra]` (rose). User gets immediate visual confirmation and can't accidentally re-vote.
- New i18n keys: `duplicateModal.{close,closeAfterVote,addAnywayPro,addAnywayContra,confirmAddTitle,confirmAddBody,confirmAddYes,confirmAddBack,votedProBadge,votedContraBadge}`.

## [1.4.0] — 2026-05-20

### Sprint 72 — LLM reliability + submit-time duplicate detection

#### LLM provider hardening
- Anthropic request body no longer sends `top_p` alongside `temperature` — Claude Haiku 4.5 rejected combined requests with `400 invalid_request_error`. Default `temperature` is the sole sampling knob; `LLMOptions.topP` removed from the public type and callers cleaned up
- Retry-with-backoff on transient Anthropic errors (408, 425, 500, 502, 503, 504, **529 overloaded**): up to 2 retries with exponential delay (500 ms → 1500 ms). 529s are now invisible to users instead of bubbling up as "AI temporar indisponibil"
- 4xx/5xx logs now include the first 500 chars of the response body so future API issues surface immediately instead of as opaque `status:400`

#### Submit-time duplicate detection (the headline feature)
- New three-state modal (`validating` → `matches` / `saving` → `closed`) that takes over when the user submits a proposal:
  - **validating** — spinner + "Validăm propunerea ta…" placeholder, shown the instant the user clicks Submit (drawer closes immediately)
  - **matches** — cards with a green similarity bar (linear gradient ending at the LLM-rated percentage) + LLM explanation + hover-revealed Pro/Contra buttons that let the user vote on an existing proposal without leaving the modal; footer: Renunță / Adaugă cu vot Contra / Adaugă cu vot Pro
  - **saving** — spinner + "Salvăm propunerea ta…" until the server action completes, covering the brief loading-skeleton flicker from `revalidatePath`
- `useProposalForm` rewritten: similarity check happens on submit (not on typing). `flushSync` forces the modal to mount before the LLM fetch begins
- Form uses `onSubmit + preventDefault` instead of `<form action>` to avoid React 19's form-action transition batching state updates until the async function resolved — that batching was making the modal appear only after the LLM call finished
- Stale-state guard: a ref tracks which `useActionState` result we've already handled, so a previous `state.success = true` can no longer close the modal the moment a new submit transitions modalState to "validating" (this was the "modalul nu mai apare la a doua încercare" bug)
- LLM prompt rewritten to return only matched proposals (`{matches: [...]}`) instead of a full ID→score map; previous prompt + `maxTokens: 320` were truncating the JSON response on projects with 15+ proposals, so almost everything fell back to Jaccard which couldn't see "let's work from home" ≈ "Go fully remote". maxTokens raised to 2048; client threshold lowered 50 → 40
- New parser accepts both new `{matches: [...]}` shape and legacy `{id: {...}}` for robustness

#### Live-updates WebSocket
- `NEXT_PUBLIC_WS_ENABLED` env flag gates the project-live-panel WS client. Default off — `next start` can't perform WS upgrades without a custom Node server, and the infinite reconnect loop was flooding the console with `NS_ERROR_WEBSOCKET_CONNECTION_REFUSED`. Polling-only mode is now the default; flip the flag when a custom server is in place

#### i18n
- New keys: `duplicateModal.{title,description,validating,validatingHint,saving,cancel,submitAnyway,submitWithPro,submitWithContra}`, `vote.{proCast,contraCast,failed}` in both en + ro

#### UX
- "Submit Proposal" / "Depune Propunerea" button reskinned (`bg-green-600`, `font-semibold`, `size="default"`, embedded spinner during pending) so it reads as clearly active

## [1.3.0] — 2026-05-19

### Sprint 71 — LLM provider migration, project sharing, dynamic OG images

#### LLM provider
- Replace Gemini + OpenAI fallback with **Anthropic Claude Haiku 4.5** as the sole LLM provider
- Direct REST call to Anthropic Messages API; throttling, hourly request/token caps and cost tracking preserved
- Health endpoint feature flag renamed `aiGemini`/`aiOpenAI` → `aiAnthropic`

#### Project sharing
- New `projects.share_token` column with unique nullable index (migration `0039_sprint71_share_token`)
- `generateShareToken` + `revokeShareToken` server actions, rate-limited and gated by `canManageResource`; draft projects refused
- New public read-only route `/p/[token]` — no login required to view
- Vote and comment controls on shared pages redirect unauthenticated visitors to `/auth/login?redirect=/p/<token>`, returning them to the shared page after magic-link auth
- Share dialog on canonical project page with Generate / Copy / Revoke / Rotate
- `noindex/nofollow` robots metadata on shared routes
- `project_share` audit log entries for generate/revoke (token value never logged)

#### Dynamic OG images
- New `/api/og/project/[id]` route renders a 1200×630 social card with project title, status, top 5 proposals (vote bars), and aggregate totals
- Built with `next/og` (ImageResponse + Satori); exempted from auth proxy so social-media scrapers can fetch
- Wired into `openGraph` + `twitter` metadata for both `/projects/[id]` and `/p/[token]`
- Cache-bust query param derived from `project.updated_at`; vote and proposal actions now bump that timestamp so the OG URL changes whenever activity changes

#### UX polish
- `/projects` listing hides archived projects by default; new "All (incl. archived)" status option lets users opt in
- Header search bar mode toggle switched to icon-only buttons (Type / Sparkles / Zap) — long Romanian labels no longer cover the placeholder
- Filter chips + results merged into a single absolute-positioned dropdown — toggling filters no longer grows the header
- "Clear filters" button now has visible background and border

#### Internals
- `getProjectProposals` accepts `currentUserId: string | null` and skips the user-vote subquery for guests
- `VoteButtons`, `ProposalList`, `ProposalItem`, `CommentThread`, `ProjectComments` gain optional `guestRedirect` prop
- `project_share` added to `AuditEntity` union
- `/api/og/` added to public path prefix in auth proxy

#### Fixes
- Post-commit git hook no longer crashes on sprint files with zero unchecked items (`grep -c` exit-1 + `|| echo 0` produced multiline output that `[ -gt 0 ]` rejected)

## [Unreleased]

### Sprint 60 — Performance & Scale: Advanced Caching & Optimization
- Configurable TTL tiers (5 tiers) with entity-type mapping for 14+ data types
- Tag-based cache invalidation with bidirectional index (tag->keys, key->tags)
- Cache warming system with registered warmers, batch and single-key operations
- HTTP cache header utilities with 5 policies (static/apiPublic/apiPrivate/page/none)
- ETag generation with conditional request support (If-None-Match/304)
- CDN-ready static asset headers (immutable 1-year for JS/CSS)
- Query result caching decorator with automatic TTL and tag association
- Prepared statement metadata tracking with LRU eviction
- Enhanced connection pool stats (peak active, total acquired/released)
- Performance budgets with Core Web Vitals thresholds
- Client-side Web Vitals collection via sendBeacon
- Unified performance monitoring dashboard at /admin/perf-dashboard
- Web Vitals collection API (POST/GET) with P75 summary
- Performance alerting with configurable warning/critical thresholds
- Prefix-based bulk cache invalidation
- 22 new EN/RO translation keys

## [1.2.0] — 2026-02-22

### Sprint 52 — Advanced Search & Discovery
- Vector embeddings infrastructure with OpenAI and local TF-IDF fallback
- Semantic search engine: FTS, semantic, and hybrid modes with Reciprocal Rank Fusion
- Content recommendations based on embedding similarity, voting patterns, and popularity
- Trend detection: keyword frequency, vote momentum, growth tracking
- Search bar with FTS/Semantic/Smart mode toggle
- Trending widget and recommendations widget on dashboard
- Similar proposals component with embedding-based matching
- GET endpoint for proposal similarity via embeddings
- PostgreSQL schema parity for embeddings table
- Full i18n support (English and Romanian)

## [1.1.0] — 2026-02-16

### Sprint 9 — Email/Password Authentication
- Email/password registration with bcrypt hashing
- Dual-auth login (magic link + password)
- Email verification flow with resend capability
- Password recovery (forgot → reset via email)
- Rate limiting on all auth endpoints
- Mail log system for fast smoke testing

### Sprint 10 — UI/UX Polish
- Complete Romanian (RO) translations (150+ i18n keys)
- Locale switcher with full page content translation
- Date/number localization per locale
- Proposal form layout improvements
- Visual hierarchy: semantic badges, consistent empty states
- Dark/light mode consistency
- Mobile responsive fixes (320px+)
- Auth pages and dashboard visual polish

### Sprint 11 — Critical UX Fixes (from user review)
- Logout properly clears session, no sidebar on public pages
- Auth pages use minimal centered layout
- Locale persists across navigation via cookie
- Admin 403 Access Denied page
- PWA install popup: once per session
- Voting UX: filled icons, highlight, remove tooltip
- Delete confirmation modals
- Search functional with correct linking
- Date format localized (dd.mm.yyyy for RO)

### Sprint 12 — Final Polish
- Profile page translations
- Dark mode WCAG AA contrast improvements
- Tooltips on all icon buttons
- Sidebar/header remaining translations
- Logout flow verification

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0-rc1] - 2026-02-16

### Security
- Added authentication (401) to `/api/search`, `/api/votes/stream` endpoints
- Added admin-only auth guard (401/403) to `/api/email/deliverability` endpoint
- Added error logging to `/api/me` catch block
- Added outer try/catch with 500 response to `/api/votes/stream` SSE endpoint

### Changed
- Extracted project data fetching into `src/app/projects/[id]/queries.ts` (page: 306 -> 204 lines)
- All API routes now return proper error responses (400/401/403/404/500)
- Test coverage improved from 96.35% to 97.55% lines (479 tests, up from 453)

### Added
- Error recovery test suite (`tests/unit/error-recovery.test.ts`, 15 tests)
  - SMTP send failure and connection timeout handling
  - AI API timeout, 429 rate limit, and 500 server error recovery
  - Invalid/expired/malformed JWT token handling
  - Vote events and rate limiter stress testing
  - XSS sanitization verification
- Coverage gap tests (`tests/unit/coverage-gaps.test.ts`, 8 tests)
  - Rate limiter cleanup function with time manipulation
  - i18n variable interpolation and locale fallback
- Expanded smoke test suite (20 tests, up from 8)
  - Search API authentication enforcement
  - Export API authentication enforcement
  - SSE vote stream authentication enforcement
  - i18n locale rendering and switcher presence
  - Admin panel authentication requirement
  - Email deliverability admin-only access
  - `/api/me` unauthenticated response

### Fixed
- Version bumped to v1.0.0-rc1 (all tests pass, zero build errors)

## [0.7.0] - 2026-02-16

### Added
- Database performance indexes (15 new indexes)
  - Indexes on userId, projectId, proposalId for all tables
  - Composite index on audit_logs (entity, entity_id)
  - Auto-applied via migration `0002_sprint7_indexes.sql`
- Admin page error boundary with retry and back-to-dashboard navigation
- Admin page loading skeleton matching page layout structure
- Shared `StatCard` component (`src/components/stat-card.tsx`)
- CSRF module (`src/lib/csrf.ts`) extracted from auth for better separation
- Comprehensive test suites: csrf, auth-session, notifications, mail, stat-card, utils
- 63 new unit tests (453 total, up from 390)

### Changed
- Test coverage improved from 82% to 96.35% lines
  - auth.ts: 35% -> 97%
  - notifications.ts: 76% -> 100% line coverage
  - mail.ts: 0% -> 100% line coverage
  - utils.ts: 0% -> 100%
- Dashboard page refactored under 300-line limit (extracted StatCard, formatRelativeTime)
- Auth module refactored under 300-line limit (CSRF functions extracted to dedicated module)
- Admin page uses shared StatCard component (removed duplicate)

### Accessibility
- WCAG 2.1 AA improvements across all pages
  - `aria-current="page"` on active nav/pagination links
  - `aria-label` on search input, vote buttons, stat cards, pagination
  - `aria-pressed` on vote toggle buttons
  - `aria-hidden="true"` on all decorative icons
  - `role="navigation"`, `role="banner"`, `role="main"`, `role="combobox"` landmarks
  - `role="listbox"` and `role="option"` on search results
  - `role="status"` and `aria-live="polite"` on search loading indicator
  - `<time>` elements with `dateTime` for activity timestamps
  - Focus styles on search result items

### Performance
- 15 database indexes for common query patterns (userId, projectId, proposalId lookups)
- Smooth CSS transitions on sidebar (200ms), buttons (150ms), cards (200ms hover shadow)

## [0.6.0] - 2026-02-16

### Added
- PDF/CSV export for project reports (fixes #7)
  - API route `GET /api/projects/[id]/export?format=pdf|csv`
  - HTML report with vote charts, proposals, and comments
  - CSV export with all project data in tabular format
  - Export buttons on project detail page
- Progressive Web App (PWA) support (fixes #12)
  - Web manifest (`public/manifest.json`) with app metadata
  - Service worker (`public/sw.js`) with offline caching
  - Offline fallback page (`public/offline.html`)
  - Install prompt banner component
  - SVG app icon
- Email notifications for votes and comments
  - Proposal owners notified when their proposals receive votes
  - Proposal owners notified when comments are added
  - Debounced notifications (max 1 per proposal per 15 minutes)
  - Fire-and-forget: never breaks application flow
- Project deadline countdown and auto-close
  - Live countdown timer component (days, hours, minutes, seconds)
  - Voting and commenting blocked after deadline passes
  - "Voting Closed" badge for expired projects
  - Urgent styling when deadline is imminent
- Admin panel (`/admin`)
  - Admin-only access with RBAC enforcement
  - User management with inline role editing
  - System stats dashboard (users, projects, proposals, votes)
  - Audit log viewer showing recent 20 entries
  - Admin link in sidebar (visible only to admins)
  - `GET /api/me` endpoint for current user info
- SEO improvements
  - Dynamic `generateMetadata` on project pages (title, description, Open Graph)
  - `robots.txt` with sitemap reference
  - Dynamic `sitemap.xml` listing all projects
  - JSON-LD structured data (WebApplication schema)
  - Canonical metadata in root layout
- Comprehensive E2E tests (Playwright)
  - Auth flow tests (login page, form validation, protected routes)
  - Navigation tests (homepage, header, 404, public assets)
  - API endpoint tests (search, export, health, rate limiting)
  - Security header tests (CSP, X-Frame-Options, CORS)
- Unit tests for new modules
  - Rate limiter tests (6 tests)
  - Input sanitization tests (11 tests)
  - Export generation tests (12 tests)

### Security
- Rate limiting on `/auth/request` endpoint
  - Max 5 requests per email per 15 minutes
  - Max 20 requests per IP per 15 minutes
  - Returns 429 with Retry-After header
- Input sanitization library (`src/lib/sanitize.ts`)
  - HTML entity escaping, tag stripping, object sanitization
- Security headers via middleware
  - Content-Security-Policy (CSP) with strict directives
  - X-Content-Type-Options: nosniff
  - X-Frame-Options: DENY
  - X-XSS-Protection: 1; mode=block
  - Referrer-Policy: strict-origin-when-cross-origin
  - Permissions-Policy: camera=(), microphone=(), geolocation=()

### Changed
- Sidebar now shows Admin link for admin users
- i18n translations extended with admin navigation key
- Middleware updated with security headers and PWA public paths

## [0.5.0] - 2026-02-16

### Added
- GitHub Actions CI/CD pipeline (fixes #11)
  - Lint, type check, unit test, and build jobs on every push/PR
  - Node 22 with npm cache, parallel job execution
  - Build job depends on lint + typecheck + test passing
- Full-text search for projects and proposals using SQLite FTS5 (fixes #10)
  - FTS5 virtual tables with automatic sync triggers
  - Search API endpoint `GET /api/search?q=<query>`
  - Search bar component in header with debounced input and dropdown results
  - Falls back to LIKE queries if FTS tables unavailable
- Audit logging for all user actions (fixes #9)
  - `audit_logs` table: userId, action, entity, entityId, details, ipAddress
  - Fire-and-forget logging in all server actions (create, update, delete, vote, comment)
  - Auto-migration system for new database tables
- Docker volume backup/restore scripts (fixes #3)
  - `scripts/backup.sh` — consistent SQLite backup via `.backup` command
  - `scripts/restore.sh` — restore with integrity check, container restart, health wait
  - Support for both staging and dev environments
- Email deliverability verification (fixes #2)
  - `src/lib/email-deliverability.ts` — SPF, DKIM, MX record checker
  - API endpoint `GET /api/email/deliverability` for domain verification
  - Documentation: `docs/wiki/Email-Deliverability.md` with setup instructions
- Internationalization (i18n) — EN/RO support
  - Translation library (`src/lib/i18n.ts`) with 80+ keys in English and Romanian
  - Server-side locale detection from cookie (`src/lib/i18n-server.ts`)
  - Client-side `useLocale` hook for components
  - Locale switcher button (EN/RO toggle) in header
  - Sidebar navigation uses translated strings
  - Root layout sets `<html lang>` from locale
- API documentation (OpenAPI 3.1 specification)
  - `docs/openapi.yaml` covering all API routes
  - Schemas for all request/response types
  - Authentication, search, health, SSE, email endpoints documented
- Performance optimizations
  - Bundle analyzer (`npm run analyze`) via `@next/bundle-analyzer`
  - `optimizePackageImports` for lucide-react tree-shaking
  - Dynamic import for sidebar (client-side code splitting)
  - Next.js Image optimization config (AVIF + WebP formats)
  - Inter font with latin-ext subset for Romanian characters

### Changed
- ESLint config updated: `eslint-config-next/core-web-vitals` native flat config (fixes ESLint 9 compatibility)
- Lint script changed from `next lint` to `eslint src/` (Next.js 16 compatibility)
- Database initialization now auto-applies pending migrations on startup

## [0.4.0] - 2026-02-15

### Added
- Role-based access control (RBAC) library (`src/lib/rbac.ts`) (fixes #8)
  - Four roles: admin, manager, member, viewer
  - 13 granular permissions (project/proposal CRUD, vote, comment, user management)
  - Admin can manage all projects regardless of ownership
  - Viewer role restricted to read-only access
  - Permission checks enforced in all server actions
- Real-time voting updates via Server-Sent Events (SSE) (fixes #6)
  - SSE endpoint `GET /api/votes/stream?projectId=xxx`
  - In-process event emitter (`src/lib/vote-events.ts`) for per-project subscribers
  - Client-side `useVoteStream` hook with auto-reconnect
  - Vote counts update live in ProposalList without page refresh
- AI rate limiting with cost tracking (fixes #4)
  - Configurable per-hour request limit (`AI_MAX_REQUESTS_PER_HOUR`, default 60)
  - Configurable per-hour token limit (`AI_MAX_TOKENS_PER_HOUR`, default 100K)
  - Per-provider cost tracking (USD) based on token usage
  - `getAiUsageStats()` for monitoring current usage window
  - Sliding-window reset (hourly)
- Dashboard page (`/dashboard`)
  - Platform-wide stats (projects, proposals, votes, comments)
  - User's projects and proposals lists
  - Recent votes with pro/contra badges
  - Activity feed showing latest comments across all projects
  - Loading skeleton and error boundary
- Pagination for projects list
  - 12 items per page with page number navigation
  - Total count display and prev/next controls
  - Reusable `Pagination` component
- Toast notifications via Sonner (shadcn/ui)
  - Success/error toasts on all mutations (create, update, delete, vote, comment)
  - Rich colors, close button, bottom-right position
  - Integrated across: proposals, projects, profile, voting, comments
- Global error pages
  - Custom 404 page with navigation links
  - Global error boundary with retry and home links
  - Error digest display for debugging
- Improved home page with feature cards and navigation CTAs

### Changed
- Project detail page now uses RBAC for edit/delete visibility
- Proposal creation restricted by `proposal:create` permission
- Voting restricted by `vote:cast` permission (viewers cannot vote)
- Commenting restricted by `comment:create` permission
- Delete proposal requires `proposal:delete` (member role cannot delete)
- Sidebar navigation updated with Dashboard link
- Fixed TypeScript `any` type in project edit page (now properly typed)
- Mobile-responsive improvements across all pages
  - Flex-wrap on project detail header and status badges
  - Responsive grid layouts (320px+ compatible)
  - Proper touch targets and spacing on small screens

### Security
- RBAC enforcement on all server actions (fixes #8)
- Viewers restricted to read-only operations
- Admin bypass only via explicit `project:manage_all` permission

## [0.3.0] - 2026-02-15

### Added
- Proposals CRUD with AI-generated summaries
  - Create proposal with title, description, and initial vote
  - AI summary generation via Gemini/OpenAI on creation
  - Delete proposal (owner/admin only, cascading to votes/comments)
  - Accordion-based proposal list on project detail page
- Voting system (+1/-1 per user per proposal)
  - Composite primary key (proposalId + userId)
  - Upsert on conflict for vote changes
  - Toggle vote removal (click same vote to remove)
  - ThumbsUp/ThumbsDown buttons with active state highlighting
- Vote bar chart visualization
  - Horizontal pro/contra bar with percentages (pure CSS/Tailwind)
  - Green for pro, red for contra, with vote counts
- Threaded comments on proposals
  - Discussion sheet (shadcn Sheet) per proposal with comment count
  - Reply threading via parentId (max depth 3)
  - Relative time display (e.g., "2h ago")
- AI summarization library (`src/lib/llm.ts`, `src/lib/ai.ts`)
  - Pluggable LLM: Gemini primary, OpenAI fallback
  - Per-provider 15-min throttling on 429 responses (addresses #4)
  - Direct REST API calls (no SDK dependency)
  - Project and proposal summary generation
- Auth middleware for route protection (`src/middleware.ts`)
  - Redirects unauthenticated users to /auth/login with redirect param
  - Public routes excluded: /, /auth/*, /api/health, static assets
- User profile page (`/profile`)
  - Account info display (email, role, member since)
  - Edit first/last name form
  - Lists user's projects and proposals
  - Loading skeleton and error boundary
- Navigation updates
  - Sidebar with real nav links (Home, Projects, Profile, Sign Out)
  - Header with profile icon and Ideate home link

### Fixed
- SQLite concurrent write safety: added busy_timeout=5000 pragma (fixes #1)

## [0.2.0] - 2026-02-15

### Added
- Email magic link authentication with JWT (fixes #5: JWT session security)
  - Send magic link via SMTP (nodemailer with configurable provider)
  - Verify token and create session with HTTP-only secure cookies
  - CSRF protection with strict SameSite cookies and CSRF token
  - Automatic token rotation when <3 days remain until expiry
  - JWT security: jti for revocation, audience validation, clock tolerance
  - Minimum 32-character JWT_SECRET enforcement
- Login page (`/auth/login`) with email form and magic link request
- Auth verification page (`/auth/verify`) to handle magic link clicks
- Auth routes: POST `/auth/request`, POST `/auth/logout`
- Projects CRUD functionality
  - Projects list page (`/projects`) with grid view and status badges
  - Create project page (`/projects/new`) with form validation
  - Project detail page (`/projects/[id]`) with view and edit links
  - Project edit page (`/projects/[id]/edit`) with update form
  - Delete project functionality with confirmation dialog
  - Server actions for create, update, delete operations
  - API route GET `/api/projects/[id]` for fetching single project
  - Loading and error boundaries for all project pages
  - Auth checks on all pages and actions (owner/admin permissions)
- Smoke test suite for post-deploy verification
  - Tests homepage, health endpoint, login page, static assets
  - Verifies environment variables and database connection
  - Validates auth requirements and error handling
  - Separate Playwright config and npm script (`test:smoke`)
- Comprehensive unit tests for authentication (19 tests, 100% coverage)
- Vitest test setup file with environment variables

### Changed
- Updated `.env.example` to remove WorkOS, add SMTP and JWT config
- Enhanced auth.ts with token rotation and CSRF validation helpers

### Security
- JWT session security enhancements (addresses #5):
  - Changed SameSite from 'lax' to 'strict' for better CSRF protection
  - Added CSRF token cookie alongside session cookie
  - Implemented automatic token rotation mechanism
  - Added jti (JWT ID) for token revocation capability
  - Added audience and issuer claim validation
  - Added clock tolerance to handle time drift
- Email enumeration attack prevention (always return success)

## [0.1.0] - 2026-02-15

### Added
- Project scaffolding with architecture plan (PROJECT.md, AGENTS.md)
- Next.js 16 with TypeScript strict mode and Tailwind CSS 4
- Drizzle ORM with SQLite schema: users, projects, proposals, votes, comments
- Database migrations with WAL mode
- shadcn/ui with 11 components (Button, Card, Input, Label, Dialog, DropdownMenu, Sheet, Skeleton, Tabs, Textarea, ThemeProvider)
- Responsive layout with header, sidebar, and dark mode toggle (light/dark/system)
- Health check API endpoint (`/api/health`) with DB status
- Vitest unit testing setup with schema validation test
- Playwright E2E testing with 2 smoke tests
- Docker multi-stage build with compose (staging :4100, dev :4101)
- `.env.example` with all required environment variables
- GitHub Wiki with Architecture, Deployment, Development Guide, Testing Strategy, Sprint Log, Known Issues

### Security
- Removed hardcoded internal IPs, SMTP credentials, and database paths from public repo
- Added rule preventing test modification to hide code bugs
