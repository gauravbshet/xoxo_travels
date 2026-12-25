# Production readiness audit — XOXO Travels

Date: 25 December 2026 · Commit audited: `8d4e717` (main) · Target hosting: Vercel (Hobby now, Pro later), Supabase Postgres, Clerk, Razorpay, Cloudflare R2, Resend, Upstash, Ably.

How this was checked: by reading the code paths themselves (not package.json), a script that lists every server
action and API route with the auth checks in its body, `npm audit`, the Prisma schema, and earlier runtime checks
in this project (signed-out route tests, webhook signature rejection, a production standalone build serving real
database pages). Nothing here was load-tested. **No numbers for latency, throughput or concurrent users exist yet,
and none are claimed.**

Status key: **IMPL** implemented and verified · **PARTIAL** gaps · **MISSING** · **OPTIMIZE** works, not production-grade
· **N/A** not needed for this architecture · **UNVERIFIED** needs infrastructure or runtime access.

---

## A. Executive summary

**Verdict: ready for a soft launch with test payments; not yet ready for real customers.** The code is in better
shape than most at this stage. Access control, payment integrity, input validation and the security headers hold
up under evidence. What's missing is mostly around the code, not in it: no CI, no verified backups, no uptime
alerting, no error tracking configured, no load test, and a hosting plan whose terms forbid commercial use.

**Critical risks (fix before taking real money)**
1. **Vercel Hobby is non-commercial.** Taking real bookings on it breaks Vercel's terms; the project can be paused,
   which takes the site down. Stay on Razorpay test keys until Pro. (P1)
2. **Backups unverified.** The live database is also the one used for testing. Backup and restore have never been
   checked. A bad migration or deletion has no proven way back. (P0 until verified)
3. **Sample reviews and profiles look real (C3).** Showing invented reviews to paying customers is a consumer-law
   and trust problem. (P1)
4. **No error tracking or uptime alert.** `NEXT_PUBLIC_SENTRY_DSN` is unset, so production errors only go to logs
   nobody watches; no one is told if the site goes down. (P1)

**Performance**: no bottleneck found in the code. Catalogue pages are cached (`"use cache"` with tags, refreshed on
admin edits), queries use `select`/`take` and indexes, and nothing is N+1. Unmeasured: real Core Web Vitals and
database latency.

**Scalability**: the app is stateless (sessions in Clerk, data in Postgres, files in R2, chat in Ably, rate limits in
Upstash), so Vercel can run many instances. The first ceiling will be **database connections**: each instance keeps
up to 3, all through Supabase's pooler, whose limit depends on the Supabase plan (unverified). How many users that
supports is unknown until load-tested.

**Deployment risk**: there is no CI, so a broken commit to `main` deploys straight to production. Production builds
also run database migrations automatically, against the same database used for testing.

---

## B. Implementation status matrix

### 1. Frontend performance

| Feature | Status | Evidence | Problem / note | Priority |
|---|---|---|---|---|
| Lazy loading of routes | IMPL | App Router splits per route; `loading.tsx` on detail pages and all admin pages | — | — |
| Dynamic imports for heavy components | N/A | No `next/dynamic` anywhere; no heavy client widget (no maps, editors, charts libraries) | Revisit if one is added | P3 |
| Image optimization | IMPL | `next/image` in 11 files; `components/ui/photo.tsx` wrapper | User photos (avatars, chat) use plain `<img>`; small, already resized to ≤2048 px JPEG by `lib/clean-photo.ts` | P3 |
| WebP/AVIF | IMPL | `next.config.ts` `images.formats: ["image/avif","image/webp"]` | — | — |
| Responsive images (`sizes`) | IMPL | 31 `sizes=` uses | — | — |
| Compression and sizing | IMPL | `minimumCacheTTL` 30 days; uploads re-encoded client-side (`clean-photo.ts`) | — | — |
| Debounced search | N/A | Only search box is admin packages (`admin/packages/page.tsx`), a submit form, not search-as-you-type | — | — |
| Throttled high-frequency events | N/A | No scroll/resize/mousemove handlers doing work | — | — |
| Pagination | PARTIAL | Admin bookings/customers use `Pager`; reviews/verifications capped (`take: 50/20`); My bookings `take: 50` | Admin packages, group trips, offers, destinations load all rows — fine for a catalogue of tens, not thousands | P3 |
| Skeleton loaders | IMPL | 24 `loading.tsx` files; `Skeleton` component | — | — |
| Empty states | IMPL | `EmptyState` used across account, admin, invoice | — | — |
| Error states | IMPL | `app/(site)/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx` | — | — |
| Unnecessary re-renders | IMPL | Mostly server components; 8 `useMemo`/`useCallback` where needed | Not profiled | P3 |
| Static asset caching | IMPL | Next serves `/_next/static` immutable; media route `max-age=31536000` | — | — |
| CDN | IMPL (infra) | Vercel edge network; R2 public bucket behind `media.xoxo.travel` | — | — |
| Core Web Vitals | UNVERIFIED | No `useReportWebVitals`, no Speed Insights | No field data. See F-12 | P2 |
| Bundle size / unused deps | PARTIAL | No analyzer. `@opennextjs/cloudflare` and `wrangler` are installed for a Cloudflare build that is in progress in the working tree (`open-next.config.ts`, `custom-worker.ts`, uncommitted) | Keep while that work continues; remove if hosting stays on Vercel (F-1) | P3 |
| Lint clean | IMPL (fixed in Phase 1) | `filter-drawer.tsx` resets its draft on open instead of in an effect; ESLint ignores `.open-next`, `.wrangler`, `.claude` | `custom-worker.ts` (uncommitted Cloudflare work) still uses `@ts-ignore` | — |

### 2. Backend and database

| Feature | Status | Evidence | Problem / note | Priority |
|---|---|---|---|---|
| Redis caching | N/A | Upstash is used for rate limits only (`lib/rate-limit-core.ts`) | Next's own cache (`"use cache"`, 27 uses) covers catalogue reads; adding Redis would duplicate it | — |
| Cache invalidation | IMPL | `lib/cache-tags.ts`; admin actions call `updateTag(...)`; webhooks/maintenance call `revalidateTag(..., "max")` | Destinations share the `packages` tag (documented) | — |
| Connection pooling | IMPL | `lib/db.ts` `PrismaPg` max 3 in production, idle 10 s, connect timeout 10 s; `env-check.ts` warns unless port 6543 + `pgbouncer=true` | Total ceiling = instances × 3 vs Supabase pooler limit (UNVERIFIED) | P2 |
| N+1 queries | IMPL | Only loop-with-await is reference-collision retry (`checkout/actions.ts:144`, ≤5) | — | — |
| Query efficiency | IMPL | `select`/`include` scoped throughout; `groupBy` for admin counts | — | — |
| Indexing | IMPL | 41 indexes/uniques in `schema.prisma` covering booking status/date, user lookups, payments by order/payment id, chat, partners | — | — |
| DB-level pagination | IMPL | `take`/`skip` via `Pager` on large admin lists | See pagination note above | — |
| Avoid loading unneeded rows | IMPL | Bounded `take` on public lists and maintenance batches (`take: 50`) | — | — |
| ORM usage | IMPL | Prisma with typed selects; raw SQL only for `FOR UPDATE` locks | — | — |
| Transactions | IMPL | 13 `$transaction`s; row locks in `lib/payments/locks.ts` for seats and bookings | — | — |
| API response size | IMPL | Server actions return small typed objects | — | — |
| Brotli/Gzip | IMPL (infra) | Vercel compresses automatically | — | — |
| API response caching | N/A | Dynamic APIs are per-user or webhooks; catalogue cached at page/data level | — | — |
| Request timeouts (outbound) | IMPL | Razorpay 10 s (`razorpay.ts`), Resend 10 s (`email/send.ts`), Upstash 1.5 s, DB connect 10 s | — | — |
| Query (statement) timeout | MISSING | No `statement_timeout` anywhere | A slow query holds one of only 3 connections until the function times out (F-7) | P2 |
| Connection management | IMPL | One client per instance (`globalThis.prisma`) | — | — |

### 3. Security

| Feature | Status | Evidence | Problem / note | Priority |
|---|---|---|---|---|
| Argon2id / password storage | N/A | No passwords stored; Clerk handles credentials | Clerk's hashing is Clerk's responsibility | — |
| RBAC | IMPL | `User.role` admin/user; `roleForEmail` from `ADMIN_EMAILS` (`lib/auth/user-sync.ts`) | Two roles only, by email list | — |
| Server-side authorization | IMPL | Admin layout `adminOr404()`; every admin action `assertAdmin`; scan of all server actions and routes found none unguarded. User actions scope writes by `userId` (e.g. `partners/actions.ts endTrip`, `chat/actions.ts access()`, `payment-actions.ts ownedOrder()`) | Public by design: `joinWaitlist` (IP rate-limited), `/api/health` | — |
| Route protection | IMPL | `src/proxy.ts` Clerk `auth.protect()` on account, checkout, partners, chat, admin, APIs; verified signed-out → 307 to sign-in | Pages also check again server-side | — |
| SQL injection | IMPL | Prisma everywhere; 6 raw queries are tagged templates (parameterised); no `$queryRawUnsafe` | — | — |
| XSS | IMPL | React escaping; 5 `dangerouslySetInnerHTML`, all JSON-LD with `<` escaped, plus one static string | — | — |
| CSRF | IMPL | Server actions: Next's Origin/Host check; route handlers that change state are signed webhooks (Razorpay HMAC, Clerk svix) | — | — |
| Cookies (Secure/HttpOnly/SameSite) | IMPL (Clerk) | Session cookies set by Clerk; app sets none | — | — |
| JWT / session security | IMPL (Clerk) | Short-lived Clerk session tokens | — | — |
| Rate limiting | IMPL | `config/security.ts` rules (checkout, payment, coupon, upload, profile, verification, review, waitlist, partner trips, 120 actions/min/IP); Upstash, required in production | Upstash outage fails **open** (logged), deliberate | — |
| Brute-force protection | IMPL (Clerk) | Sign-in attempts handled by Clerk | — | — |
| Input validation | IMPL | zod on every action input; PAN regex; phone; URLs (`safeNext`) | — | — |
| File upload security | PARTIAL | Presigned PUTs to per-user prefix, magic-byte check, size check, rejected files deleted (`lib/uploads.ts verifyUpload`); EXIF stripped | Presigned PUT doesn't cap size, so an oversized file can sit in R2 until confirm rejects it, or forever if never confirmed (F-9) | P3 |
| CORS | IMPL | No permissive CORS on APIs; R2 CORS set per bucket (done in setup) | Add the production domain to R2 CORS at go-live | — |
| Secrets management | IMPL | `.env*` git-ignored; history checked: no env file ever committed; startup check prints key names only | — | — |
| Security headers / CSP | IMPL | `lib/security-headers.ts`: CSP (with `unsafe-inline` scripts, documented trade-off), HSTS preload, `frame-ancestors 'none'`; tested | — | — |
| Dependency scanning | PARTIAL | Critical `cross-spawn` fixed in Phase 1 (7.1.2). Left: 4 high, 4 moderate, from the Prisma CLI (mysql2, effect; mysql2 unused with Postgres) and the OpenNext toolchain (terser). CI fails on any critical | Enable Dependabot (F-3) | P2 |
| OWASP Top 10 | PARTIAL | A01 access control, A03 injection, A05 headers, A07 auth: covered as above. A06 vulnerable components: see audit. A09 logging/monitoring: weak (section 7) | — | P2 |

### 4. Scalability and infrastructure

| Feature | Status | Evidence | Problem / note | Priority |
|---|---|---|---|---|
| Horizontal scaling | IMPL (infra) | Vercel functions scale per request | — | — |
| Stateless backend | IMPL | No in-process state in production: rate-limit memory mode throws in production; local realtime/upload routes return 404 in production | — | — |
| Load balancer / multiple instances | N/A | Provided by Vercel | — | — |
| Sessions across instances | IMPL | Clerk tokens, nothing in memory | — | — |
| Shared state in Redis | IMPL | Rate-limit counters in Upstash | — | — |
| Database scalability | UNVERIFIED | One Supabase Postgres (Tokyo per earlier setup; Vercel region is Mumbai) | Cross-region round trips add latency to every query; check Supabase plan limits | P2 |
| Connection pool limits | PARTIAL | 3 per instance | Never measured against the pooler's ceiling | P2 |
| Autoscaling | IMPL (infra) | Vercel | Hobby has lower limits | — |
| Graceful shutdown | N/A | Serverless functions; `after()` work finishes via Vercel's `waitUntil` | — | — |
| Health check | IMPL | `/api/health` runs `SELECT 1`, 503 on failure, no-store | Nothing polls it yet (section 7) | — |
| Resource use / bottlenecks | UNVERIFIED | — | Needs load test | P2 |

### 5. Background processing and reliability

| Feature | Status | Evidence | Problem / note | Priority |
|---|---|---|---|---|
| Job queue | N/A (for now) | No queue; slow work (emails) runs after the response via `after()`; periodic work via Vercel Cron `/api/cron/maintenance` | Volume doesn't justify a queue yet | — |
| Heavy work outside requests | IMPL | Emails in `after()`; seat expiry, email retries in maintenance | — | — |
| Retries | IMPL | Missed confirmation emails retried for 7 days (`lib/maintenance.ts`); refunds retryable after 60 s (`admin/bookings/actions.ts`) | On Hobby the cron runs once a day | P2 |
| Exponential backoff | N/A | Retries are cron-paced, not tight loops | — | — |
| Dead-letter queue | PARTIAL | Failed refunds stay `refund_pending` with a booking note and a staff email (`lib/email/staff.ts`); "Refunds due" on admin overview | Emails that fail for 7 days stop silently | P3 |
| Idempotency | IMPL | Payment `razorpayOrderId`/`razorpayPaymentId` unique; webhook "safe to receive twice"; booking reference unique; refund claim before calling Razorpay; `planRefund` subtracts live refunds; Clerk webhook upserts | — | — |
| Duplicate request prevention | IMPL | Row locks (`FOR UPDATE`) on seats and bookings; buttons disable while pending | — | — |
| Circuit breaker | N/A | Short timeouts + fail-open rate limits cover the same need at this size | — | — |
| Third-party failure handling | IMPL | Razorpay timeout → "checking" state + webhook backup; email failure retried; Upstash fail-open | — | — |
| Database failure handling | PARTIAL | Health returns 503; pages show the error page | No statement timeout (F-7) | P2 |
| Distributed locking | IMPL | Postgres row locks (`lib/payments/locks.ts`) | — | — |

### 6. Database reliability and backup

| Feature | Status | Evidence | Problem / note | Priority |
|---|---|---|---|---|
| Automatic backups | UNVERIFIED | Supabase-side; nothing in repo | Check the plan: daily backups are plan-dependent | **P0** |
| Point-in-time recovery | UNVERIFIED | Supabase add-on | — | P1 |
| Retention | UNVERIFIED | — | — | P1 |
| Migration safety | PARTIAL | Prisma migrations, additive so far; production build applies them (`scripts/vercel-build.mjs`), previews never do | No staging database; test and live share one DB | P1 |
| Rollback strategy | MISSING | Prisma has no down migrations | Write the reverse SQL for each risky migration; rely on backups | P2 |
| Data integrity | IMPL | FKs, uniques, enums, paise as integers, invoice counter table | — | — |
| Transaction consistency | IMPL | See section 2 | — | — |
| Recovery procedure / restore test | MISSING | No runbook; never restored | F-4 | **P0** |

### 7. Monitoring, logging, observability

| Feature | Status | Evidence | Problem / note | Priority |
|---|---|---|---|---|
| Structured JSON logs | MISSING | 23 `console.*` calls with `[area]` prefixes | Readable in Vercel logs; not queryable as fields | P3 |
| Centralized logs | PARTIAL (infra) | Vercel runtime logs (short retention on Hobby) | — | P2 |
| Error tracking | PARTIAL | `lib/monitoring/*` sends to Sentry from `instrumentation.ts onRequestError` and the browser listener | **DSN not set**, so it only logs (F-5) | P1 |
| APM / OpenTelemetry / tracing | MISSING | — | Not needed before traffic; Vercel Observability covers basics | P3 |
| Correlation IDs | MISSING | — | Vercel adds `x-vercel-id`; not attached to error reports (F-10) | P3 |
| API / DB latency monitoring | MISSING | — | Supabase dashboard has query stats (UNVERIFIED) | P2 |
| CPU / memory | N/A (infra) | Vercel manages | — | — |
| Alerting | PARTIAL | Staff emails for refund problems only | No alert for downtime or error spikes | P1 |
| Uptime monitoring | MISSING | `/api/health` exists, nothing calls it | F-6 | P1 |

### 8. Testing and deployment

| Feature | Status | Evidence | Problem / note | Priority |
|---|---|---|---|---|
| Unit tests | PARTIAL | 28 tests, 7 files: payment ledger, capture, refund plan, pricing/TCS/PAN, terms redirects, partner matching, security headers | Good coverage of money logic; none for checkout flow | P2 |
| Integration / API / DB tests | MISSING | — | — | P2 |
| Auth/authorization tests | MISSING (automated) | Verified manually (signed-out redirects, admin 404) | — | P2 |
| End-to-end tests | MISSING | — | F-11 | P2 |
| Load / stress / spike tests | MISSING | — | F-13; required before claiming any capacity | P2 |
| Security testing | PARTIAL | This audit and `npm audit`; no DAST | — | P3 |
| CI pipeline | IMPL (Phase 1) | `.github/workflows/ci.yml`: typecheck, lint, tests, audit on every push and PR | Make it a required check on `main` (F-2) | P1 |
| Build verification | PARTIAL (infra) | Vercel fails the deploy if `next build` fails (type errors included) | Tests and lint never run automatically | P1 |
| Deployment health checks | MISSING | — | — | P2 |
| Rollback | IMPL (infra) | Vercel "Instant Rollback" to a previous deployment | Does not roll back database migrations | — |
| Zero-downtime deploys | IMPL (infra) | Vercel atomic deploys | — | — |
| Environment separation | PARTIAL | Vercel Preview vs Production env vars; previews skip migrations | Same database for dev, preview and production | P1 |

### 9. Performance metrics

P50/P95/P99 latency, requests per second, concurrent users, error rate, database latency, cache hit ratio, CPU,
memory, queue time: **none measured in the app; all UNVERIFIED.** Vercel Observability and Supabase's dashboard
can show some of these once the site has traffic. No values are claimed in this report.

---

## C. Findings in brief (beyond the matrix)

- **Payments are the strongest part.** Amounts are checked against Razorpay's captured payment, signatures are
  verified, webhook and browser confirmation converge on one idempotent path, refunds can't be double-sent, and
  seat counts are locked. This was the area of most earlier work (H1–H7) and it shows.
- **Access control has no gaps found.** Every server action and API route was listed by script; each either checks
  admin, checks the signed-in user and scopes the write to their rows, is a signed webhook, or is public on purpose.
- **Production guards exist in code.** Mock payments, local storage and local realtime refuse to run in
  production; missing keys are listed at startup (`lib/env-check.ts`).
- **Weak spots are operational**: nobody is alerted when things break, nothing proves backups work, and nothing
  stops a broken commit reaching customers.

## D. Risk classification

| ID | Issue | Class |
|---|---|---|
| R1 | Backups and restore unverified; test and live data in one database | **P0** |
| R2 | Vercel Hobby forbids commercial use | P1 |
| R3 | Seeded sample reviews/profiles shown as real (C3) | P1 |
| R4 | No CI: untested commits deploy to production — CI added; still to require it on `main` | P1 |
| R5 | Error tracking not configured (no Sentry DSN) | P1 |
| R6 | No uptime monitoring or downtime alert | P1 |
| R7 | No staging database; production migrations run on the shared DB | P1 |
| R8 | No statement timeout; 3 connections per instance | P2 |
| R9 | High/moderate advisories in Prisma CLI and OpenNext toolchain; no Dependabot | P2 |
| R10 | No load test; capacity unknown | P2 |
| R11 | No end-to-end test of booking → payment → invoice | P2 |
| R12 | Daily maintenance cron on Hobby (email retries up to a day late) | P2 |
| R13 | Database region (Tokyo) far from functions (Mumbai) | P2 |
| R14 | No Core Web Vitals field data | P2 |
| R15 | Upload size not capped at R2; unconfirmed uploads linger | P3 |
| R16 | Logs unstructured; no request IDs on error reports | P3 |
| R17 | Filter drawer lint error — fixed | — |

## E. Roadmap

**Phase 1 — before any real payment**
1. Verify Supabase backups and do one restore into a scratch project (F-4). *(R1)*
2. Create a separate production database; keep the current one for development and previews (F-8). *(R1, R7)*
3. Decide C3: remove or label sample content. *(R3)*
4. Add CI (F-2) and remove the leftover dependency (F-1). *(R4, R9)*
5. Set the Sentry DSN (F-5) and an uptime monitor on `/api/health` (F-6). *(R5, R6)*
6. Move to Vercel Pro before switching Razorpay to live keys; then set the cron to every 15 minutes. *(R2, R12)*

**Phase 2 — performance** (measure first)
7. Add a statement timeout (F-7). *(R8)*
8. Turn on Speed Insights or log Web Vitals (F-12). *(R14)*
9. Consider moving the database to the Mumbai region, or the functions to Tokyo, once latency is measured. *(R13)*

**Phase 3 — reliability**
10. One end-to-end test of the booking path (F-11). *(R11)*
11. R2 lifecycle rule or signed content length for uploads (F-9). *(R15)*

**Phase 4 — scalability**
12. Load test on a preview deployment with test keys (F-13), then size the connection pool against Supabase's limit. *(R10)*

**Phase 5 — observability polish**
13. Request IDs on error reports (F-10); structured logs only if log volume makes plain text hard to search. *(R16)*

Dependencies: F-13 needs F-8 (never load-test the live database). Live payments need Pro (R2) and F-4. The 15-minute
cron needs Pro.

## F. Implementation instructions

**F-1 Cloudflare packages** (R9)
Only if hosting stays on Vercel and the Cloudflare work in the working tree is dropped:
```powershell
npm uninstall @opennextjs/cloudflare
```
Test: `npm run build`, `npm audit --omit=dev` (the three OpenNext/terser entries disappear). If hosting stays on
Vercel, also delete `Dockerfile`, `.dockerignore`, `wrangler.jsonc`, `cloudflare/`, `docs/DEPLOY-CLOUDFLARE.md`
and `npm uninstall -D wrangler`.

**F-2 CI on GitHub Actions** (R4) — new file `.github/workflows/ci.yml`, no new services:
```yaml
name: CI
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm test
      - run: npm audit --omit=dev --audit-level=critical
```
Lint must pass first (fix R17). Then in GitHub → Settings → Branches, require this check on `main`.
Verify: push a branch with a failing test; the check goes red and the merge button is blocked.

**F-3 Dependency alerts** (R9): GitHub → Settings → Code security → enable Dependabot alerts. No code.

**F-4 Backups and a restore test** (R1): Supabase dashboard → Database → Backups. Confirm daily backups exist
and their retention (plan-dependent; PITR is an add-on). Restore the latest into a new Supabase project, then run
`npx prisma migrate status` against it and spot-check bookings and payments. Write the steps and the time it
took into `docs/GO-LIVE.md`. Repeat quarterly.

**F-5 Error tracking** (R5): create a Sentry project, set `NEXT_PUBLIC_SENTRY_DSN` in Vercel (Production and
Preview). The code is already wired (`lib/monitoring`). Verify: the startup line `NEXT_PUBLIC_SENTRY_DSN: errors
are only logged` disappears from Vercel logs; trigger a test error on a preview and see it in Sentry.

**F-6 Uptime monitoring** (R6): any free external monitor (UptimeRobot, Better Stack) polling
`https://xoxo.travel/api/health` every 5 minutes, alerting websitexoxotravel@gmail.com. It returns 503 when
the database is unreachable. No code.

**F-7 Statement timeout** (R8): in Supabase SQL editor, for the role in `DATABASE_URL`:
```sql
ALTER ROLE postgres SET statement_timeout = '15s';
```
(Use the actual role name from the connection string. Set at the role, because the transaction pooler doesn't
accept per-connection startup options.) Migrations use `DIRECT_DATABASE_URL`; if a future migration needs longer,
run `SET statement_timeout = 0;` at its top. Verify: `SHOW statement_timeout;` in a new connection.

**F-8 Separate production database** (R1, R7): create a second Supabase project in the region nearest Mumbai.
Put its URLs in Vercel **Production** env vars only; keep the current database in Preview and local `.env`.
First production deploy applies all migrations; then seed only real catalogue data (not sample reviews).

**F-9 Upload size at R2** (R15): optional. Either an R2 lifecycle rule deleting objects under `avatars/`, `ids/`
and `chat/` that no row references (needs a small cleanup job), or sign `Content-Length` into the presigned PUT in
`lib/storage/index.ts createUpload` so R2 rejects larger bodies. The confirm step already deletes bad files.

**F-10 Request IDs on errors** (R16): in `src/instrumentation.ts onRequestError`, add
`requestId: request.headers["x-vercel-id"]` to the tags passed to `reportError`. Lets a Sentry error be matched
to its Vercel log line.

**F-11 End-to-end test** (R11): Playwright (new dev dependency) with one test: open an overseas package, sign in
with a Clerk test user, accept terms, book with PAN, pay with a Razorpay test card, see the invoice with TCS. Run it
against a Vercel preview URL, not in every CI run at first.

**F-12 Web Vitals** (R14): Vercel dashboard → Speed Insights → enable, and add `@vercel/speed-insights` with
`<SpeedInsights />` in `app/layout.tsx` (new dependency, small). The CSP needs `https://va.vercel-scripts.com`
in `script-src` and `connect-src` if Vercel's script is served from there.

**F-13 Load test** (R10): k6 (run locally, no new service) against a preview deployment pointed at a copy of the
database, with Razorpay test keys. Start with catalogue pages and the health route, ramp 10 → 200 virtual users,
watch Vercel function duration and Supabase connections. Record P50/P95/P99 and the error rate; repeat after
changes. Only then state a capacity number.

---

*What this audit could not check: Supabase plan, backups and pooler limits; Vercel plan limits; Clerk, Razorpay,
R2 and Resend dashboard settings; real traffic metrics. Those are marked UNVERIFIED above.*
