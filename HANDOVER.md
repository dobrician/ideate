# Ideate — canonical handover

## Claude Haiku 5.5 — production, 23 December 2026

DC approved the paid probe and the release. Main `7dedd7f` (#92), production image `078df450612e`, rollback image `96d45a6855c4` together with the previous `ANTHROPIC_MODEL` value (see `ops/README.md`).

Validation: five live calls through the application code on fictional data (summary, duplicates, suggestions, conflict, no conflict) all returned HTTP 200 with `end_turn` and parsed correctly, for $0.0013. After deploy, one more call ran in a temporary container with the production image and environment file and an isolated database. All 22 public smoke tests pass on both hosts. Hashes of users (68), projects (7), proposals (37), votes (187) and comments (44) match before and after. Not verified: a complete authenticated SSO login, since the stored browser sessions have expired. CI Smoke and E2E cannot start because Playwright 1.58.2 does not support the Ubuntu 26.04 runner.

## Approved production promotion — 4 October

DC approved publishing the reviewed essential user experience. PR #86 was squash-merged into #73, then #73 into main (`160b646`); application/test source matches the reviewed `ecb537d`. Production now runs image `96d45a6855c4` (`localhost/ideate-essential:20261004-ecb537d`, also `docker.io/library/ideate-staging:latest`) through the unchanged `ideate-staging.service` on :4100. The existing production volume, environment, Redis and SurCod SSO credentials/origins are retained. Test remains on its independent `.next-opus-polish` runtime and synthetic database.

Validation: the same source previously passed 2736 unit tests, lint/typecheck/build and 87 relevant E2E cases. The production container build and all 22 live public smoke tests now pass. Existing SSO sessions return `/api/me` 200 with the expected admin mapping on both hosts; OIDC authorization smoke verifies PKCE and production callback. Native browser at 390px confirms all three proposal headers are 60px tall, with no horizontal overflow. Google provider login was not repeated. No AI calls or outgoing email. Read-only Drizzle hashes of all projects (7), proposals (37), votes (187) and comments (44) match before/after. Current demo has three proposals and two actor votes, already present before this deploy; no reset or data edits were performed.

Rollback: retag `localhost/ideate-rollback:pre-essential-20261004` (image `a20e131fbea0`) as `docker.io/library/ideate-staging:latest`, restart only `ideate-staging.service`, and rerun public smoke. Keep the same production volume. Consistent private SQLite backup, image-build/smoke logs and data proofs are under `/tmp/codex-ideate-promote-20261004` (0700, registered through 11 October). Durable nonsecret verification: `/home/dc/.local/state/surcod-demo/ideate-production-promotion-proof.json` (0600). Previous phase entries below describe their historical test-only scope.

## Opus 5.5 adversarial preview polish — 4 October (#90)

Four actual Opus 5.5 OAuth reviews: findings, REQUEST_CHANGES, core PASS, scoped pagination PASS. The owner implements only validated preview corrections: keyboard logout/search, focused combobox semantics and guest return context, bounded project-card summaries, recoverable account forms and predictable creation cancel. Mobile closed-chart masks/hover slivers are corrected; Projects alone opts into compact mobile pagination. Production remains `a20e131fbea0`; frozen routes/actions/auth/AI/schema remain untouched. Active test becomes `.next-opus-polish/standalone`, with `.next-mobile-compact` retained for rollback. Review decisions and deferrals: `docs/design/Adversarial-Preview-Review.md` (#91). Final proof: `/home/dc/.local/state/surcod-demo/ideate-opus-review-proof.md`.


Outcomes: four real Opus 5.5 reviews with final core and scoped pagination PASS; 2736 units/212 files, lint/typecheck/build, 87 relevant browser cases across three profiles and 22 live preview smoke checks pass. Native public-browser checks confirm compact opaque mobile charts and focus recovery. Intermediate failures and corrected genuine test-harness bugs are retained in evidence. Read-only demo state is identical before/after. Active test build `.next-opus-polish` is protected through 3 November; production image/database are unchanged. Logs and reviewer responses remain registered through 11 October.

## Mobile proposal compaction — 4 October (#89)

DC reopened only mobile proposal layout after reviewing doubled headers on the test host. Titles and independent controls share one 60px header, with 44px touch targets; summaries stay collapsed below 640px and open with the title. Desktop preview/expanded interactions, vote palette and backend remain unchanged. Deploy this review to test only; production remains on its accepted SSO image. Active test build becomes `.next-mobile-compact/standalone`; `.next-sso-only` remains its rollback. Validation evidence and final status are in `/home/dc/.local/state/surcod-demo/ideate-mobile-layout-proof.md`. No AI, email, auth, schema, data or infrastructure changes.

Validation: 2729 unit tests per branch pass; lint/typecheck/build pass; 45 targeted preview E2E cases pass across all three browser profiles, 3 canonical geometry checks and 22 live preview smoke checks pass. Native browser confirms 60px headers at 320/390px without overflow. Initial new-test failures were a summary-versus-description locator bug, corrected without weakening layout assertions; evidence retained. Demo state is identical before/after (two proposals, zero owner votes). Active build protected through 3 November; logs through 11 October.

## SSO-only authentication — 4 October

DC explicitly authorized removing Ideate's local authentication on production and test (#87), reopening only authentication dependencies of the frozen project screen. Sign-in goes directly to SurCod SSO with PKCE and a safe project return destination. All local registration/password/magic-link/verification/recovery routes, authentication mail templates, credential settings, invitation-to-local-registration UI/API and bcrypt dependency are retired. Failed SSO offers one retry; logout revokes the application session and returns to public home.

Existing users, roles, provider mappings and databases are retained. Legacy credential/token columns are inactive and intentionally preserved; no destructive schema migration. Existing session cookies require one fresh SSO login because new sessions must explicitly identify the SSO authentication method. No unrelated essential-preview UX is promoted to production. The public test seed endpoint is disabled by explicit opt-in plus loopback-origin restrictions; fixtures use isolated session cookies rather than obsolete password login. Authentication checks send no email and make no AI calls.

Validation/deployment complete:2729 units on each branch (207 canonical/209 preview files),585/567 distinct E2E cases verified including retained failures and passing rechecks, final45 auth/chat/comment fixture cases on each branch,22 live smoke checks per public origin, lint/typecheck/build, real local SSO and admin identity preserved on both hosts. Native browser confirms direct SSO entry and Google option; Google authentication itself remains unverified. Proof: `/home/dc/.local/state/surcod-demo/ideate-sso-only-proof.md`; fresh private capture states retain their existing0600 paths. Production image is `a20e131fbea0`; test uses protected `.next-sso-only/standalone`. No authentication mail or AI calls in this phase. #88 records the pre-existing missing/enforced proxy-IP attribution risk; frozen contribution policy is unchanged. #76 remains open for seed-reset isolation.

## Project code freeze and essential user experience preview

DC explicitly freezes the accepted project management screen and all interactions. Protect `/projects/[id]`, its edit route and `/p/[token]`, including proposal creation, AI duplicate review, voting, discussion, attachments, lifecycle, theme and mobile behavior. Shared navigation/CSS/auth/action/data changes must not alter these flows indirectly; reopen affected frozen scope only on DC's explicit instruction. The source review and proposed next-phase sequence are in `docs/design/User-Experience-Review.md` (#71, with #74 for SSO). Recommendations consolidate Projects as the sole home, retire redundant Dashboard/profile content lists, simplify account and SSO entry, then search and global prompts. DC subsequently authorized implementation in a separate public test version; it is now live there only. Production retains the accepted project interface and database, with DC's subsequent SSO-only authentication change. The original review remains the design baseline; current runtime and verification details are in the final section below.

## Current owner and runtime

The existing Ideate agent owns this project; SurCod coordinates capture read-only. Continue on `sprint/2026-10-03-decision-focused-project`, draft PR [#73](https://github.com/dobrician/ideate/pull/73). Public runtime: `https://ideate.surcod.ro`; legacy `idea.surmont.co` redirects permanently with path/query preserved; SSO-only image `a20e131fbea0` (#87), based on the accepted project release `878075b`. Prior image `bda634076936` remains available for rollback. Local development is on port 4101. Do not modify existing database files/backups in the worktree or run the global seed for a demo reset.

## SurCod family-holiday demonstration — ready

Public project: [Our next family holiday](https://ideate.surcod.ro/p/b4b59b23-f210-4e8b-a77a-823f1904befd).
Project ID: `5870f7bc-79fa-427d-bc85-a64803750f2b`.

Exactly two English proposals, no calendar years in project/proposal content:

1. **A week by the sea in Crete** — family beach holiday, swimming, a small seaside apartment.
2. **A mountain cabin getaway** — hiking and nature.

Existing actor: `ciprian.dobrea@gmail.com`. Fictional authors: Emma Parker and James Reed, with their notification preferences disabled. Initial state: Crete 2 Pro, cabin 1 Pro; actor has no vote on Crete or cabin. No comments. This is a separate project; the prior customer-experience demo remains intact.

Actual browser verification attempted **A family beach holiday in Crete**, detected a 95% semantic duplicate of the existing Crete proposal, cast +1 on the existing idea and closed with **Done — I voted**. No third proposal was created. Server/cache evidence proves one new Anthropic Haiku inference, 1559ms, 579 tokens, application estimate 0.002895 USD. DC explicitly authorized up to 0.05 USD on the existing API after the paid-provider limitation was reported; no service was activated. Do not replace this with a mock or claim OAuth was used.

Reset removed only the actor's Crete vote and this unique demo prompt's cache entry, preserving live-response evidence. Exactly two proposals and no actor vote were verified afterward in the database and browser. Unrelated-data hashes matched across preparation and reset. No application changes or deploy were needed; no emails, WhatsApp, DC notification or Tibi task registry were used.

## Private access and capture instructions

Do not commit, print or paste credentials. Authorized capture handoff files:

- `/home/dc/.local/state/surcod-demo/ideate-access.json` — mode 0600; authenticated portable storageState, public URL and expiry.
- `/home/dc/.local/state/surcod-demo/ideate-storage-state.json` — mode 0600; standalone browser state, English locale and light theme. `/api/me` validated access as the actor.
- `/home/dc/.local/state/surcod-demo/ideate-handoff.md` — non-secret exact text, UI locators, real AI proof and strict reset procedure.
- `/home/dc/.local/state/surcod-demo/ideate-evidence/` — preserved inference, vote/reset proofs and screenshots.
- `/home/dc/.local/state/surcod-demo/ideate-reset.cjs` — guarded owner reset helper, mode 0600; Drizzle only. It refuses unexpected proposal count or actor state and never deletes a project/proposal/user or unrelated vote/cache.

The shared browser tab is already at the reset project. Capture with a smooth cursor and no zoom; only AI waiting may be cut. Submit the exact candidate text from the handoff, vote **Pro** within the duplicate review, then **Done — I voted**. Leave optional global tags unselected. AI explanation/score can vary on a new inference; the prepared prompt's cache was cleared so capture gets a fresh real call. Keep additional paid usage within the authorized ceiling.

## Verification and continuity

The unchanged deployed source was verified with 2,864 unit tests, all 636 browser cases (one Safari fixed-delay SSE case passed unchanged in isolation, issue #83), TypeScript/ESLint/build, and 32 public smoke checks. This preparation additionally verifies actual live AI, authenticated UI voting, exactly two proposals, reset and unrelated-data preservation. No mocks or test selectors were changed for this task.

Temporary preparation scripts/log copies: `/tmp/codex-ideate-surcod-demo-20261003`, registered through 2026-10-05; permanent requested handoff and proof copies remain under the private state directory. The session expiry is in the access file. Regenerable preparation scripts are removed after delivery; the guarded reset helper is retained for capture.

## Final coordination check

A final guard observed a further live request for this demo and a new actor +1 after the initial reset (22:30 UTC); its caller was not established. Preserve the initial proofs separately and perform the same guarded reset again. The second request logs 1457ms, 547 tokens and an application estimate 0.002735 USD. Both observed requests total an estimated 0.005630 USD, below the authorized ceiling. Final DB verification again confirms exactly two proposals, no actor vote and no cached demo prompt. Capture must start only after the ready signal to avoid concurrent state changes.

## Manual theme control and palette review — 4 October

Restore a discoverable sun/moon control directly in the floating navigation (#84); language remains in the account menu. At widths below 360px use only the brand symbol to preserve Projects and three 44px controls. Real component tests cover system-dark override, keyboard switching and persistence; the browser assertion checks reload and both directions. The color analysis and schematic comparison are in `docs/design/Color-Review.md` and `docs/design/palette-review.html` (#85). Proposed colors are not applied. Do not change holiday-demo data or reset it for this UI task. Production commit `68a10c6` / image `dc53ece7a0d8` is healthy, with all 636 browser cases and 32 public smoke checks passing. Live theme switching/persistence and 320px geometry are verified. The color review was subsequently approved by DC; see the implementation verification below.

## Approved decision palette — deployed and verified

DC approved the forest/sage and clay palette (#85). Shared light/dark tokens now cover chart fills, selected Pro/Contra votes, the proposal drawer, duplicate review and own chat bubbles; primary actions follow their theme foreground. Neutral background/project surfaces integrate with this palette. Preserve error/deletion colors, chart geometry, preview/expand behavior and all production/demo data. Explicitly override the generic ghost button’s translucent dark hover for vote controls. Historical exact-color expectations and the chart test’s old emerald/rose selectors changed with the approved design requirement; new browser checks measure actual colors and contrast, preserving persisted drawer state.

Final candidate image `bda634076936` includes this hover correction and the existing OIDC build flag. All 2,869 unit tests pass (58.61s), TypeScript/ESLint/build are clean, and all three targeted palette browser cases pass (13.1s). Existing chat checks pass unchanged in all three browsers after clearing accumulated rate limits by restarting the isolated server. All 639 distinct browser cases are verified against this image using isolated SQLite and TLS: 632 pass in the full run (7.8m), all six chart/chat rechecks pass (10.5s), and three IP-limit checks pass separately (3.9s). Three chart failures were obsolete color selectors changed to match the approved palette; the Safari chat case hits accumulated shared test rate limits (#76) and passes unchanged after a server restart. Preserve these initial failure logs as well as passing rechecks. Production now runs `878075b` / `bda634076936`, healthy, with `dc53ece7a0d8` retained for rollback. All 32 live smoke checks pass (7.3s) with the configured mail-log path. Native browser probes confirm the actual light/dark chart, project and background colors, manual theme round trip and preference persistence after reload, with no overflow at 320px. Measured action contrast is 6.03:1 light / 7.17:1 dark; Pro 5.32 / 7.46, Contra 4.63 / 6.72, own chat 10.38 / 9.46. These measure the specified pairs, not whole-product conformance. Native screenshot capture fails in the current preview client; computed browser proof is preserved in `public-palette.json`. Existing projects, proposals and demo votes are unchanged; standard mandatory auth smoke uses synthetic registration accounts. Verification evidence is under `/tmp/codex-ideate-palette-20261004`, registered through 6 October.


## Domain migration and isolated essential UX test — 4 October

DC authorized a separate implementation preview at **https://test.ideate.surcod.ro**
and production at **https://ideate.surcod.ro**. The previous review-only phase is
superseded for the test branch, not production. Production keeps its existing SQLite volume and accepted project interface
from `878075b`; the authorized SSO-only patch uses image `a20e131fbea0`. Quadlet `ideate-staging.service` remains on :4100
with only APP_URL/OIDC_REDIRECT_URI overrides for the new production origin.
The legacy container name remains for continuity.

Test source is `/home/dc/work/ideate-test`, branch
`sprint/2026-10-04-essential-user-experience`, with `ideate-test.service` on :4104.
Its independent synthetic database is `/home/dc/.local/share/ideate-test/ideate.db`;
no production data was imported. Private environment is
`/home/dc/.config/ideate/test.env` (0600), distinct JWT secret and existing
Development OIDC client. Outbound SMTP and public E2E seed access are disabled.
The live standalone build must remain protected while systemd uses it.

Projects becomes the sole home in test; Dashboard redirects; account content
lists, technical search controls, project-creation options and intrusive
onboarding/install prompts leave ordinary user pages. Direct SSO
login and role-restricted admin remain. No frozen project route, proposal
component, shared palette/CSS, mutation, schema or AI code changes. The subsequent
SSO-only authentication change is explicitly authorized on both hosts.
The detailed test-branch README and ops documentation describe build/rollback.
Do not promote this preview to production without DC's review.

The existing homelab agent owns DNS/NPM/TLS/redirect changes; it verified TLS
SANs, test noindex/no-store, exact OIDC callbacks and permanent 301 preservation.
The existing SurCod agent updated 5 maintained files / 11 hostname occurrences
in commit `3f53fe0`; production CTAs now link directly to the new domain, without
changing the Ideate video asset. No coordination messages used WhatsApp/email or the Tibi task registry.
The production auth smoke nevertheless sent two technical emails (magic link
and verification, 07:48 UTC) to its existing surcod.ro catch-all test addresses.
This breached DC's no-email constraint and was disclosed. Do not repeat outbound
auth smoke on production without explicit authorization; test SMTP is disabled.

Real local SSO authorize/PKCE/token exchange/Projects200/me200 verified on both
origins. Read-only Drizzle confirms SSO subject `393477611709858307` maps to
existing production Ciprian admin `e7b89463-9426-444d-abe6-7ededa897003` even though
its provider email differs. Test-only OAuth mapping was aligned to synthetic
Ciprian owner `d71bebde-4622-4e11-9166-72468a8b96aa`; the initial test account was
retained. A new real test login verifies that mapping. Owner `/api/me` checks
confirm Ciprian/admin on both origins. Google login remains unverified and
requires DC's fresh provider login; do not claim Google identity completion.
Private browser states remain in `ideate-oidc-local-state.json` (0600) under
`/home/dc/.local/state/surcod-demo`. Nonsecret proof files include
`ideate-oidc-local-proof.json`, `ideate-owner-session-proof.json`,
`ideate-identity-mapping.jsonl`, `ideate-freeze-proof.txt` and the final
`ideate-origins-live.md`. Production32 and final test32 smoke checks pass.
The existing PWA missing offline route (#72) remains open; static-asset smoke
now checks actual CSS/JS responses rather than unrelated global networkidle.

The synthetic test project is [Our next family holiday](https://test.ideate.surcod.ro/p/52009dd9-1a37-4b34-8c10-8fd5073c60db),
with exactly two English proposals and no initial owner vote. Production demos
and their capture/reset instructions are not reseeded or altered by this phase.
Verification/build logs are in `/tmp/codex-ideate-simplify-20261004`, registered
through 11 October. Protect the active test worktree/build through 3 November;
renew protection if review continues. Remove only owned regenerable inactive
builds/test processes, preserve evidence and unrelated data/backups.


Final preview verification: **2,869 unit tests / 213 files pass** (79.49s),
TypeScript/lint/build pass, and all **621 distinct E2E cases** are verified.
Full run: 614/615 pass (10.2m); the single mobile-Chrome navigation transport
failure passes unchanged after restarting the isolated server (3.4s). Three
IP-limit checks pass separately (7.6s, #76), plus three final public-origin
checks against the deployed metadata build (7.6s). Targeted165 UI cases also
pass. Final test32 smoke passes (15.6s); production32 passed (11.7s). Retain
initial failure evidence. Tests for retired Dashboard/profile tabs/search
controls changed only with approved requirements; direct replacement tests
cover account/redirect/search/SSO. No underlying frozen application defect was
hidden by changing its tests. Private live HTTP proof confirms healthy DBs,
PKCE S256/exact callbacks, test noindex/no-store and direct HTTP/HTTPS301
preserving encoded spaces and repeated query parameters.

Preview implementation commit `97af9dc`, integrated with canonical migration
handover at `769d309`; draft [PR #86](https://github.com/dobrician/ideate/pull/86)
stacks on [PR #73](https://github.com/dobrician/ideate/pull/73). Both are registered
with the existing Ideate thread. SSO issue #74 is closed with live proof; #71
remains open for DC's preview review and subsequent approved reductions.
