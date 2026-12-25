# Graph Report - xoxo_travels  (2026-12-25)

## Corpus Check
- 329 files · ~112,944 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .woff2 4, .woff 4, (none) 1)

## Summary
- 1588 nodes · 5390 edges · 71 communities (57 shown, 14 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 157,611 input · 0 output

## Graph Freshness
- Built from commit: `33bb9fe9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- partners/page.tsx
- rate-limit.ts
- (site)/offers/page.tsx
- profile/actions.ts
- realtime/index.ts
- app/layout.tsx
- chat/actions.ts
- my-trips.tsx
- partner-buttons.tsx
- (site)/layout.tsx
- next
- db.ts
- storage/index.ts
- eslint.config.mjs
- holidays/[slug]/page.tsx
- assertAdmin
- ui/index.ts
- group-trips/[slug]/page.tsx
- checkout-form.tsx
- (site)/group-trips/page.tsx
- cn.ts
- EmptyState
- partners/actions.ts
- admin/trip-form.tsx
- @opennextjs/cloudflare
- cn
- Runtime Dependencies
- partner-buttons.tsx
- getCurrentUser
- group-trips.ts
- clerk/route.ts
- Dev Dependencies
- Admin Loading States
- account/page.tsx
- TypeScript Config
- checkout-form.tsx
- mobile-navbar.tsx
- Go-Live Guide
- NPM Scripts
- holidays/page.tsx
- Geo Distance Matching
- promos.ts
- config.ts
- Field
- seed-data.ts
- package-form.tsx
- formatINR
- offer-form.tsx
- Skeleton
- destinations.ts
- PackageForm
- Next.js Agent Notes
- Vercel Config
- Goa OG Card
- Home OG Card
- cf-build.mjs
- Categories Config
- Font Licenses
- Graphify Rules
- Logo Source
- File Icon
- Globe Icon
- Public Logo
- Next.js Logo
- Vercel Logo
- Window Icon
- App Favicon
- env-check.ts
- compare-store.ts
- profile/page.tsx

## God Nodes (most connected - your core abstractions)
1. `next` - 151 edges
2. `cn()` - 146 edges
3. `Button()` - 111 edges
4. `formatINR()` - 90 edges
5. `react` - 81 edges
6. `db` - 57 edges
7. `Badge()` - 54 edges
8. `getCurrentUser` - 50 edges
9. `adminOr404()` - 44 edges
10. `AdminHeader()` - 41 edges

## Surprising Connections (you probably didn't know these)
- `Page()` --calls--> `PagePlaceholder()`  [EXTRACTED]
  _to_delete_old/_to_delete_sign-in-page.tsx → src/components/layout/page-placeholder.tsx
- `SignInPage()` --calls--> `AuthSetupNotice()`  [EXTRACTED]
  _to_delete_old/sign-in/[[...sign-in]]/page.tsx → src/components/auth/auth-setup-notice.tsx
- `SignUpPage()` --calls--> `AuthSetupNotice()`  [EXTRACTED]
  _to_delete_old/sign-up/[[...sign-up]]/page.tsx → src/components/auth/auth-setup-notice.tsx
- `submit()` --calls--> `saveProfile()`  [EXTRACTED]
  src/components/profile/profile-form.tsx → src/app/(site)/(clerk)/account/profile/actions.ts
- `onRemove()` --calls--> `removePhoto()`  [EXTRACTED]
  src/components/profile/photo-uploader.tsx → src/app/(site)/(clerk)/account/profile/actions.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Production third-party services for go-live** — docs_go_live_supabase, docs_go_live_clerk, docs_go_live_razorpay, docs_go_live_resend, docs_go_live_cloudflare_r2, docs_go_live_ably, docs_go_live_upstash, docs_go_live_sentry [EXTRACTED 0.95]

## Communities (71 total, 14 thin omitted)

### Community 0 - "partners/page.tsx"
Cohesion: 0.19
Nodes (17): Content(), date(), Empty(), MatchesSkeleton(), metadata, Notice(), Onboarding(), one() (+9 more)

### Community 1 - "rate-limit.ts"
Cohesion: 0.12
Nodes (25): nextConfig, cspMode, RateRule, rateRules, requireUpstashInProduction, clientIp(), g, hit() (+17 more)

### Community 2 - "(site)/offers/page.tsx"
Cohesion: 0.11
Nodes (32): AboutPage(), metadata, pillars, values, metadata, OffersPage(), till, CancellationPolicy() (+24 more)

### Community 3 - "profile/actions.ts"
Cohesion: 0.16
Nodes (23): checkUpload(), confirmPhoto(), docTypes, genders, idBlocked(), me(), profileSchema, removePhoto() (+15 more)

### Community 4 - "realtime/index.ts"
Cohesion: 0.22
Nodes (15): GET(), ablyKey(), connectUrl(), g, localBus, publish(), real(), RealtimeEvent (+7 more)

### Community 5 - "app/layout.tsx"
Cohesion: 0.15
Nodes (14): GlobalError(), metadata, RootLayout(), viewport, SiteError(), ErrorListener(), bricolage, bricolageRupee (+6 more)

### Community 6 - "chat/actions.ts"
Cohesion: 0.15
Nodes (23): access(), connectChat(), imagePrefix(), markRead(), requestChatImage(), sendMessage(), ChatRoom(), onPhoto() (+15 more)

### Community 7 - "my-trips.tsx"
Cohesion: 0.16
Nodes (15): Matches(), MatchesHeading(), Chip(), filterHref(), Group(), MatchFilters(), MatchFilterState, dLong (+7 more)

### Community 8 - "partner-buttons.tsx"
Cohesion: 0.23
Nodes (11): withdrawRequest(), DiscoverableToggle(), Err(), RespondButtons(), State, useAction(), WithdrawButton(), ConfirmButton() (+3 more)

### Community 9 - "(site)/layout.tsx"
Cohesion: 0.33
Nodes (8): SiteLayout(), Footer(), FooterGate(), MobileBottomNav(), tabs, MotionProvider(), CompareTray(), hasOwnBottomBar()

### Community 10 - "next"
Cohesion: 0.06
Nodes (80): next, AdminBookings(), metadata, STATUSES, metadata, AdminCustomer(), metadata, AdminCustomers() (+72 more)

### Community 11 - "db.ts"
Cohesion: 0.17
Nodes (17): zod, deleteDestination(), DestinationInput, refresh(), Result, saveDestination(), schema, day (+9 more)

### Community 12 - "storage/index.ts"
Cohesion: 0.18
Nodes (27): GET(), TYPES, GET(), TYPES, PUT(), PersonCard, assertKey(), Bucket (+19 more)

### Community 13 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 14 - "holidays/[slug]/page.tsx"
Cohesion: 0.13
Nodes (20): Cross(), generateMetadata(), inclusionLabel, PackagePage(), Section(), sections, Tick(), MobileBookBar() (+12 more)

### Community 15 - "assertAdmin"
Cohesion: 0.32
Nodes (9): removePhotoAdmin(), setDiscoverableAdmin(), setTripActive(), moderateReview(), RemovePhotoButton(), ReviewModeration(), useRun(), VisibilityButton() (+1 more)

### Community 16 - "ui/index.ts"
Cohesion: 0.06
Nodes (37): Loading(), metadata, Page(), AutoScroller(), Tone, tones, VerifiedBadge(), ButtonProps (+29 more)

### Community 17 - "group-trips/[slug]/page.tsx"
Cohesion: 0.13
Nodes (23): alt, contentType, Image(), size, alt, contentType, Image(), size (+15 more)

### Community 18 - "checkout-form.tsx"
Cohesion: 0.09
Nodes (33): AlreadySettled, applyCoupon(), bookingSchema, BookingState, CouponState, createBooking(), makeReference(), person (+25 more)

### Community 19 - "(site)/group-trips/page.tsx"
Cohesion: 0.18
Nodes (14): Grid(), GroupTripsPage(), metadata, monthChip(), Results(), STYLES, Chip, FilterPanel() (+6 more)

### Community 20 - "cn.ts"
Cohesion: 0.20
Nodes (8): DestinationsPage(), GridSkeleton(), metadata, Results(), Search, DestinationCard(), CopyCode(), twMerge

### Community 21 - "EmptyState"
Cohesion: 0.47
Nodes (5): metadata, month, ReviewsPage(), Stars(), EmptyState()

### Community 22 - "partners/actions.ts"
Cohesion: 0.21
Nodes (20): blockUser(), checkTrip(), declareTrip(), endTrip(), me(), readyUser(), reasons, reportUser() (+12 more)

### Community 23 - "admin/trip-form.tsx"
Cohesion: 0.13
Nodes (13): deleteTrip(), saveTrip(), TripInput, DaysEditor(), lines(), submit(), Form, STYLES (+5 more)

### Community 25 - "cn"
Cohesion: 0.05
Nodes (83): motion@^15.0.1, lucide-react, motion, HomePage(), jsonLd, metadata, ArtPicture(), BookingSearch() (+75 more)

### Community 26 - "Runtime Dependencies"
Cohesion: 0.09
Nodes (23): dependencies, aws4fetch@1.0.20, @clerk/nextjs@^7.10.0, clsx@^2.1.1, lucide-react@^1.87.0, next@^16.5.3, pg@^8.23.1, @prisma/adapter-pg@^7.10.1 (+15 more)

### Community 27 - "partner-buttons.tsx"
Cohesion: 0.25
Nodes (13): RequestButton(), SafetyMenu(), Block(), cap(), Chips(), dLong, dShort, PartnerCard() (+5 more)

### Community 28 - "getCurrentUser"
Cohesion: 0.21
Nodes (15): acceptTerms(), AcceptTermsPage(), Content(), metadata, CheckoutContent(), CheckoutPage(), CheckoutSkeleton(), metadata (+7 more)

### Community 29 - "group-trips.ts"
Cohesion: 0.11
Nodes (31): joinWaitlist(), schema, WaitlistState, generateStaticParams(), Cross(), generateMetadata(), generateStaticParams(), GroupTripPage() (+23 more)

### Community 30 - "clerk/route.ts"
Cohesion: 0.16
Nodes (19): cell(), GET(), cell(), GET(), rupees(), deletedUserSchema, envelopeSchema, POST() (+11 more)

### Community 31 - "Dev Dependencies"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^7.10.1, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@^4.23.15, @types/node@^20, @types/pg@^8.23.1, @types/react@^19 (+14 more)

### Community 34 - "account/page.tsx"
Cohesion: 0.16
Nodes (23): ConfirmationPage(), Content(), dates(), metadata, dates(), List(), metadata, AccountPage() (+15 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 37 - "checkout-form.tsx"
Cohesion: 0.06
Nodes (53): POST(), mockPayment(), orderIdSchema, outcome(), ownedOrder(), PaymentOutcome, PaymentStop, reportPaymentFailed() (+45 more)

### Community 38 - "mobile-navbar.tsx"
Cohesion: 0.13
Nodes (20): AuthButtons(), readSignedIn(), subscribe(), useSignedIn(), Wordmark(), DesktopNavbar(), active(), under() (+12 more)

### Community 39 - "Go-Live Guide"
Cohesion: 0.15
Nodes (16): Ably live chat, Clerk production auth, Cloudflare R2 file storage, Going live: XOXO Travels on Vercel, /api/health endpoint, src/config/invoice.ts (GST details), /api/cron/maintenance nightly job, Post-first-deploy checklist (+8 more)

### Community 40 - "NPM Scripts"
Cohesion: 0.11
Nodes (18): scripts, build, build:cf, check:env, db:deploy, db:generate, db:migrate, db:push (+10 more)

### Community 42 - "holidays/page.tsx"
Cohesion: 0.11
Nodes (25): ComparePage(), INCLUSIONS, metadata, Row(), Table(), FILTER_GROUPS, Grid(), HolidaysPage() (+17 more)

### Community 43 - "Geo Distance Matching"
Cohesion: 0.14
Nodes (20): boundingBox(), haversineKm(), rad(), roughDistance(), closestPerTraveller(), Point, sharedDays(), Span (+12 more)

### Community 44 - "promos.ts"
Cohesion: 0.14
Nodes (11): iso(), toGroupTrip(), toOffer(), appliesToLabel, getActiveOffers(), Offer, getPromoSlides(), offPct() (+3 more)

### Community 45 - "config.ts"
Cohesion: 0.13
Nodes (23): @clerk/nextjs, AdminLayout(), Gate(), metadata, ClerkLayout(), metadata, SignInPage(), metadata (+15 more)

### Community 46 - "Field"
Cohesion: 0.24
Nodes (10): react, DestinationForm(), slugify(), initial, WaitlistForm(), Loc, TripForm(), Field() (+2 more)

### Community 48 - "seed-data.ts"
Cohesion: 0.10
Nodes (22): all, DESTINATIONS, OFFERS, PACKAGES, REVIEWS, TRIPS, db, toReview() (+14 more)

### Community 50 - "package-form.tsx"
Cohesion: 0.21
Nodes (13): daySchema, deletePackage(), PackageInput, packageSchema, savePackage(), SaveResult, setPackageActive(), Day (+5 more)

### Community 51 - "formatINR"
Cohesion: 0.05
Nodes (77): server-only, cancelBooking(), completeRefund(), load(), Loaded, notify(), reference, refundOwedPayment() (+69 more)

### Community 53 - "offer-form.tsx"
Cohesion: 0.15
Nodes (16): deleteOffer(), OfferInput, saveOffer(), cap(), CheckGroup(), Day, MEAL_OPTIONS, SaveMessage() (+8 more)

### Community 54 - "Skeleton"
Cohesion: 0.14
Nodes (25): ChatPage(), metadata, Room(), ChatListPage(), List(), metadata, BookingsPage(), Loading() (+17 more)

### Community 55 - "destinations.ts"
Cohesion: 0.14
Nodes (18): generateStaticParams(), DestinationPage(), generateMetadata(), generateStaticParams(), metadata, SavedPage(), sitemap(), GroupTripCard() (+10 more)

### Community 57 - "PackageForm"
Cohesion: 0.29
Nodes (3): PackageForm(), remove(), toggleActive()

### Community 58 - "Next.js Agent Notes"
Cohesion: 0.50
Nodes (4): Next.js Agent Rules (breaking changes, read node_modules docs), next/font (Geist), Next.js (create-next-app project), Vercel deployment

### Community 61 - "Vercel Config"
Cohesion: 0.50
Nodes (3): crons, regions, $schema

### Community 62 - "Goa OG Card"
Cohesion: 0.67
Nodes (3): XOXO.Travels wordmark with house icon, Goa Open Graph social card (blue gradient, Goa beaches/shacks, 14 packages from Rs12,999, best Nov-Feb), Book on xoxotravels.in button

### Community 63 - "Home OG Card"
Cohesion: 0.67
Nodes (3): XOXO.Travels wordmark with house icon, Home Open Graph social card: Plan less. Travel more., Book on xoxotravels.in button

### Community 66 - "Font Licenses"
Cohesion: 0.67
Nodes (3): Bricolage Grotesque font license (SIL OFL 1.1), DM Sans font license (SIL OFL 1.1), SIL Open Font License 1.1

### Community 79 - "env-check.ts"
Cohesion: 0.19
Nodes (12): dotenv@^17.4.2, dotenv, problems, onRequestError(), register(), checkProductionEnv(), need(), v() (+4 more)

### Community 82 - "compare-store.ts"
Cohesion: 0.21
Nodes (9): COMPARE_MAX, EMPTY, listeners, read(), slugs, subscribe(), onStorage(), useCompare() (+1 more)

### Community 87 - "profile/page.tsx"
Cohesion: 0.15
Nodes (16): Card(), Content(), metadata, missingLabel, ProfilePage(), PhotoUploader(), onRemove(), Chips() (+8 more)

## Knowledge Gaps
- **27 isolated node(s):** `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job`, `src/config/security.ts (rate limit enforcement)`, `src/config/site.ts (contact details)` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 441 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `partners/page.tsx`, `rate-limit.ts`, `(site)/offers/page.tsx`, `profile/actions.ts`, `app/layout.tsx`, `chat/actions.ts`, `my-trips.tsx`, `partner-buttons.tsx`, `(site)/layout.tsx`, `db.ts`, `storage/index.ts`, `holidays/[slug]/page.tsx`, `assertAdmin`, `ui/index.ts`, `group-trips/[slug]/page.tsx`, `checkout-form.tsx`, `(site)/group-trips/page.tsx`, `cn.ts`, `EmptyState`, `admin/trip-form.tsx`, `cn`, `Runtime Dependencies`, `getCurrentUser`, `group-trips.ts`, `clerk/route.ts`, `Dev Dependencies`, `account/page.tsx`, `checkout-form.tsx`, `mobile-navbar.tsx`, `holidays/page.tsx`, `promos.ts`, `config.ts`, `Field`, `seed-data.ts`, `package-form.tsx`, `formatINR`, `offer-form.tsx`, `Skeleton`, `destinations.ts`, `env-check.ts`, `compare-store.ts`, `profile/page.tsx`?**
  _High betweenness centrality (0.294) - this node is a cross-community bridge._
- **What connects `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `rate-limit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11553030303030302 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `partners/page.tsx`, `(site)/offers/page.tsx`, `chat/actions.ts`, `my-trips.tsx`, `partner-buttons.tsx`, `(site)/layout.tsx`, `next`, `holidays/[slug]/page.tsx`, `ui/index.ts`, `checkout-form.tsx`, `(site)/group-trips/page.tsx`, `cn.ts`, `admin/trip-form.tsx`, `partner-buttons.tsx`, `group-trips.ts`, `clerk/route.ts`, `account/page.tsx`, `checkout-form.tsx`, `mobile-navbar.tsx`, `config.ts`, `Field`, `package-form.tsx`, `offer-form.tsx`, `Skeleton`, `destinations.ts`, `PackageForm`, `compare-store.ts`, `profile/page.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `(site)/offers/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11295681063122924 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Field` to `partners/page.tsx`, `(site)/offers/page.tsx`, `profile/actions.ts`, `app/layout.tsx`, `chat/actions.ts`, `my-trips.tsx`, `partner-buttons.tsx`, `(site)/layout.tsx`, `next`, `holidays/[slug]/page.tsx`, `assertAdmin`, `ui/index.ts`, `checkout-form.tsx`, `(site)/group-trips/page.tsx`, `cn.ts`, `admin/trip-form.tsx`, `cn`, `Runtime Dependencies`, `partner-buttons.tsx`, `getCurrentUser`, `group-trips.ts`, `clerk/route.ts`, `Dev Dependencies`, `account/page.tsx`, `checkout-form.tsx`, `mobile-navbar.tsx`, `holidays/page.tsx`, `config.ts`, `package-form.tsx`, `formatINR`, `offer-form.tsx`, `Skeleton`, `compare-store.ts`, `profile/page.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `chat/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14532019704433496 - nodes in this community are weakly interconnected._