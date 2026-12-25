# Graph Report - xoxo_travels  (2026-12-25)

## Corpus Check
- 329 files · ~113,801 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .woff2 4, .woff 4, (none) 3)

## Summary
- 1599 nodes · 5399 edges · 84 communities (70 shown, 14 thin omitted)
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
- photo-uploader.tsx
- realtime/index.ts
- app/layout.tsx
- chat/actions.ts
- confirm.ts
- desktop-hero.tsx
- (site)/layout.tsx
- next
- db.ts
- storage/index.ts
- eslint.config.mjs
- holidays/[slug]/page.tsx
- tokens/page.tsx
- cn
- group-trips/[slug]/page.tsx
- checkout.ts
- (site)/group-trips/page.tsx
- (site)/offers/page.tsx
- EmptyState
- partners/actions.ts
- offers-carousel.tsx
- razorpay.ts
- (site)/page.tsx
- Runtime Dependencies
- partner-buttons.tsx
- account/bookings/page.tsx
- formatINR
- clerk/route.ts
- Dev Dependencies
- Admin Loading States
- invoice/page.tsx
- account/page.tsx
- TypeScript Config
- group-trips.ts
- payment-actions.ts
- mobile-navbar.tsx
- Go-Live Guide
- NPM Scripts
- site.ts
- holidays/page.tsx
- Geo Distance Matching
- types.ts
- checkout-form.tsx
- Select
- server.ts
- package-details.ts
- Deploying XOXO Travels on Cloudflare (Containers)
- package-form.tsx
- admin/bookings/actions.ts
- travel-partner-banner.tsx
- offer-form.tsx
- Skeleton
- saved-list.tsx
- isValidPostgresUrl
- PackageForm
- Next.js Agent Notes
- booking-search.tsx
- seasonal-offers.tsx
- Vercel Config
- Goa OG Card
- Home OG Card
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
- button.tsx
- worker.js
- env-check.ts
- maintenance.ts
- apple-icon.tsx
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
- `AdminLoading()` --calls--> `Skeleton()`  [EXTRACTED]
  src/app/admin/loading.tsx → src/components/ui/skeleton.tsx
- `getActiveOffers()` --indirect_call--> `toOffer()`  [INFERRED]
  src/lib/data/offers.ts → src/lib/data/mappers.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Production third-party services for go-live** — docs_go_live_supabase, docs_go_live_clerk, docs_go_live_razorpay, docs_go_live_resend, docs_go_live_cloudflare_r2, docs_go_live_ably, docs_go_live_upstash, docs_go_live_sentry [EXTRACTED 0.95]

## Communities (84 total, 14 thin omitted)

### Community 0 - "partners/page.tsx"
Cohesion: 0.14
Nodes (26): Content(), date(), Empty(), Matches(), MatchesHeading(), MatchesSkeleton(), metadata, Notice() (+18 more)

### Community 1 - "rate-limit.ts"
Cohesion: 0.11
Nodes (26): nextConfig, limits, cspMode, RateRule, rateRules, requireUpstashInProduction, clientIp(), g (+18 more)

### Community 2 - "(site)/offers/page.tsx"
Cohesion: 0.13
Nodes (28): AboutPage(), metadata, pillars, values, OffersPage(), CancellationPolicy(), metadata, metadata (+20 more)

### Community 3 - "photo-uploader.tsx"
Cohesion: 0.23
Nodes (13): checkUpload(), confirmPhoto(), idBlocked(), me(), removePhoto(), requestUpload(), submitVerification(), PhotoUploader() (+5 more)

### Community 4 - "realtime/index.ts"
Cohesion: 0.22
Nodes (15): GET(), ablyKey(), connectUrl(), g, localBus, publish(), real(), RealtimeEvent (+7 more)

### Community 5 - "app/layout.tsx"
Cohesion: 0.15
Nodes (14): GlobalError(), metadata, RootLayout(), viewport, SiteError(), ErrorListener(), bricolage, bricolageRupee (+6 more)

### Community 6 - "chat/actions.ts"
Cohesion: 0.18
Nodes (20): access(), connectChat(), imagePrefix(), markRead(), requestChatImage(), sendMessage(), ChatRoom(), onPhoto() (+12 more)

### Community 7 - "confirm.ts"
Cohesion: 0.20
Nodes (17): server-only, eventSchema, paymentEntity, POST(), refundFailed(), sendBookingConfirmation(), Email, real() (+9 more)

### Community 8 - "desktop-hero.tsx"
Cohesion: 0.17
Nodes (16): ArtPicture(), BookingSearch(), onTabKey(), pick(), submit(), DesktopHero(), CompassDoodle(), SunDoodle() (+8 more)

### Community 9 - "(site)/layout.tsx"
Cohesion: 0.33
Nodes (8): SiteLayout(), Footer(), FooterGate(), MobileBottomNav(), tabs, MotionProvider(), CompareTray(), hasOwnBottomBar()

### Community 10 - "next"
Cohesion: 0.06
Nodes (90): next, AdminBookings(), metadata, STATUSES, AdminBooking(), metadata, Row(), removePhotoAdmin() (+82 more)

### Community 11 - "db.ts"
Cohesion: 0.13
Nodes (25): zod, deleteDestination(), DestinationInput, refresh(), Result, saveDestination(), schema, day (+17 more)

### Community 12 - "storage/index.ts"
Cohesion: 0.16
Nodes (29): GET(), TYPES, GET(), TYPES, PUT(), assertKey(), Bucket, cfg() (+21 more)

### Community 13 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 14 - "holidays/[slug]/page.tsx"
Cohesion: 0.15
Nodes (19): Cross(), generateMetadata(), inclusionLabel, PackagePage(), Section(), sections, Tick(), MobileBookBar() (+11 more)

### Community 15 - "tokens/page.tsx"
Cohesion: 0.16
Nodes (16): metadata, Page(), Card(), CardBody(), CardMedia(), CardProps, Ctx, listStyles (+8 more)

### Community 16 - "cn"
Cohesion: 0.17
Nodes (14): react, AutoScroller(), Tone, tones, ArrowButton(), Carousel(), Counter(), FilterDrawer() (+6 more)

### Community 17 - "group-trips/[slug]/page.tsx"
Cohesion: 0.11
Nodes (30): alt, contentType, Image(), size, alt, contentType, generateStaticParams(), Image() (+22 more)

### Community 18 - "checkout.ts"
Cohesion: 0.13
Nodes (14): all, DESTINATIONS, OFFERS, PACKAGES, REVIEWS, TRIPS, db, BookingReader (+6 more)

### Community 19 - "(site)/group-trips/page.tsx"
Cohesion: 0.19
Nodes (15): Grid(), GroupTripsPage(), metadata, monthChip(), Results(), STYLES, Chip, FilterChips() (+7 more)

### Community 20 - "(site)/offers/page.tsx"
Cohesion: 0.28
Nodes (6): metadata, till, EndingSoon(), noop(), CopyCode(), scopeHref

### Community 21 - "EmptyState"
Cohesion: 0.47
Nodes (5): metadata, month, ReviewsPage(), Stars(), EmptyState()

### Community 22 - "partners/actions.ts"
Cohesion: 0.09
Nodes (39): blockUser(), checkTrip(), declareTrip(), endTrip(), me(), readyUser(), reasons, reportUser() (+31 more)

### Community 23 - "offers-carousel.tsx"
Cohesion: 0.19
Nodes (17): BURST, P, PalmDoodle(), StampRing(), Starburst(), stroke, ArrowButton(), Campaign (+9 more)

### Community 24 - "razorpay.ts"
Cohesion: 0.19
Nodes (13): ensureCaptured(), RzpPayment, call(), capturedPayment(), keyId(), keySecret(), publicKeyId(), real() (+5 more)

### Community 25 - "(site)/page.tsx"
Cohesion: 0.19
Nodes (21): lucide-react, HomePage(), jsonLd, metadata, CustomerReviews(), fmt(), month, DestinationGrid() (+13 more)

### Community 26 - "Runtime Dependencies"
Cohesion: 0.09
Nodes (23): dependencies, aws4fetch@1.0.20, @clerk/nextjs@^7.10.0, clsx@^2.1.1, lucide-react@^1.87.0, next@^16.5.3, pg@^8.23.1, @prisma/adapter-pg@^7.10.1 (+15 more)

### Community 27 - "partner-buttons.tsx"
Cohesion: 0.26
Nodes (12): RequestButton(), Block(), cap(), Chips(), dLong, dShort, PartnerCard(), Photo() (+4 more)

### Community 28 - "account/bookings/page.tsx"
Cohesion: 0.19
Nodes (17): submitReview(), BookingsPage(), dates(), List(), metadata, ReviewForm(), submit(), addDays() (+9 more)

### Community 29 - "formatINR"
Cohesion: 0.10
Nodes (36): ConfirmationPage(), Content(), dates(), metadata, DestinationPage(), generateMetadata(), schema, Cross() (+28 more)

### Community 30 - "clerk/route.ts"
Cohesion: 0.20
Nodes (16): cell(), GET(), cell(), GET(), rupees(), deletedUserSchema, envelopeSchema, POST() (+8 more)

### Community 31 - "Dev Dependencies"
Cohesion: 0.12
Nodes (22): devDependencies, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@^4.23.15, @types/node@^20, @types/pg@^8.23.1, @types/react@^19, @types/react-dom@^19 (+14 more)

### Community 33 - "invoice/page.tsx"
Cohesion: 0.21
Nodes (15): Invoice(), InvoicePage(), metadata, money(), PrintButton(), maskPan(), financialYear(), invoice (+7 more)

### Community 34 - "account/page.tsx"
Cohesion: 0.22
Nodes (12): AccountPage(), Card(), Dashboard(), DashboardSkeleton(), dates(), Icon(), icons, metadata (+4 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "group-trips.ts"
Cohesion: 0.25
Nodes (14): buildTripDetail(), byDate(), fetchUpcoming(), getGroupTripBySlug(), getGroupTripDetail(), getUpcomingGroupTrips(), GroupTripFilters, searchGroupTrips() (+6 more)

### Community 37 - "payment-actions.ts"
Cohesion: 0.14
Nodes (21): mockPayment(), orderIdSchema, outcome(), ownedOrder(), PaymentOutcome, PaymentStop, reportPaymentFailed(), startPayment() (+13 more)

### Community 38 - "mobile-navbar.tsx"
Cohesion: 0.22
Nodes (14): AuthButtons(), readSignedIn(), subscribe(), useSignedIn(), DesktopNavbar(), active(), under(), MobileNavbar() (+6 more)

### Community 39 - "Go-Live Guide"
Cohesion: 0.15
Nodes (16): Ably live chat, Clerk production auth, Cloudflare R2 file storage, Going live: XOXO Travels on Vercel, /api/health endpoint, src/config/invoice.ts (GST details), /api/cron/maintenance nightly job, Post-first-deploy checklist (+8 more)

### Community 40 - "NPM Scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:env, db:deploy, db:generate, db:migrate, db:push, db:seed (+8 more)

### Community 41 - "site.ts"
Cohesion: 0.24
Nodes (7): Wordmark(), social, LogoProps, footerNav, mainNav, NavItem, site

### Community 42 - "holidays/page.tsx"
Cohesion: 0.20
Nodes (11): Loading(), FILTER_GROUPS, Grid(), HolidaysPage(), metadata, REGIONS, Results(), THEMES (+3 more)

### Community 43 - "Geo Distance Matching"
Cohesion: 0.15
Nodes (19): boundingBox(), haversineKm(), rad(), roughDistance(), closestPerTraveller(), Point, sharedDays(), Span (+11 more)

### Community 44 - "types.ts"
Cohesion: 0.10
Nodes (22): DestinationsPage(), GridSkeleton(), metadata, Results(), Search, DestinationCard(), DEFS, DESTINATIONS (+14 more)

### Community 45 - "checkout-form.tsx"
Cohesion: 0.05
Nodes (59): @clerk/nextjs, AdminLayout(), Gate(), metadata, AlreadySettled, applyCoupon(), bookingSchema, BookingState (+51 more)

### Community 46 - "Select"
Cohesion: 0.28
Nodes (6): joinWaitlist(), WaitlistState, initial, WaitlistForm(), TripForm(), Select()

### Community 47 - "server.ts"
Cohesion: 0.30
Nodes (10): buildEnvelope(), Dsn, ErrorContext, frames(), hex(), parseDsn(), sendToSentry(), stripQuery() (+2 more)

### Community 48 - "package-details.ts"
Cohesion: 0.11
Nodes (33): ComparePage(), INCLUSIONS, metadata, Row(), Table(), TAGS, toPackage(), toReview() (+25 more)

### Community 49 - "Deploying XOXO Travels on Cloudflare (Containers)"
Cohesion: 0.18
Nodes (10): Build-time file: `.env.production` (in the project folder, never committed), Check after deploying, Connect the domain, Deploying XOXO Travels on Cloudflare (Containers), Every deploy, Limits of this setup, One-time setup, Outside services, once the domain works (+2 more)

### Community 50 - "package-form.tsx"
Cohesion: 0.13
Nodes (20): daySchema, deletePackage(), PackageInput, packageSchema, savePackage(), SaveResult, setPackageActive(), lines() (+12 more)

### Community 51 - "admin/bookings/actions.ts"
Cohesion: 0.16
Nodes (18): cancelBooking(), completeRefund(), load(), Loaded, notify(), reference, refundOwedPayment(), Result (+10 more)

### Community 52 - "travel-partner-banner.tsx"
Cohesion: 0.27
Nodes (9): HandArrow(), Squiggle(), AVATAR_TONES, Avatars(), TravelPartnerBanner(), Pressable(), CommunityPhoto, PartnerPreview (+1 more)

### Community 53 - "offer-form.tsx"
Cohesion: 0.16
Nodes (18): DestinationForm(), Day, MEAL_OPTIONS, SaveMessage(), Section(), slugify(), textarea, Toggle() (+10 more)

### Community 54 - "Skeleton"
Cohesion: 0.11
Nodes (33): acceptTerms(), AcceptTermsPage(), Content(), metadata, ChatPage(), metadata, Room(), ChatListPage() (+25 more)

### Community 55 - "saved-list.tsx"
Cohesion: 0.30
Nodes (9): metadata, SavedPage(), SaveButton(), SavedList(), EMPTY, read(), subscribe(), toggleSaved() (+1 more)

### Community 56 - "isValidPostgresUrl"
Cohesion: 0.29
Nodes (6): dotenv@^17.4.2, prisma@^7.10.1, dotenv, prisma, create(), isValidPostgresUrl()

### Community 57 - "PackageForm"
Cohesion: 0.20
Nodes (4): cap(), CheckGroup(), DaysEditor(), PackageForm()

### Community 58 - "Next.js Agent Notes"
Cohesion: 0.50
Nodes (4): Next.js Agent Rules (breaking changes, read node_modules docs), next/font (Geist), Next.js (create-next-app project), Vercel deployment

### Community 59 - "booking-search.tsx"
Cohesion: 0.25
Nodes (7): motion@^15.0.1, motion, Labels, LABELS, TabId, TABS, popularDestinations

### Community 60 - "seasonal-offers.tsx"
Cohesion: 0.36
Nodes (5): CouponCode(), Sparkle(), dLong, SeasonalOffers(), TONES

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

### Community 77 - "button.tsx"
Cohesion: 0.25
Nodes (7): ButtonProps, CommonProps, LinkProps, Size, sizes, Variant, variants

### Community 78 - "worker.js"
Cohesion: 0.33
Nodes (3): SETTINGS, Site, worker

### Community 79 - "env-check.ts"
Cohesion: 0.23
Nodes (10): problems, onRequestError(), register(), checkProductionEnv(), need(), v(), EnvProblem, formatProblems() (+2 more)

### Community 80 - "maintenance.ts"
Cohesion: 0.60
Nodes (4): authorized(), GET(), dayStart(), runMaintenance()

### Community 82 - "compare-store.ts"
Cohesion: 0.21
Nodes (9): COMPARE_MAX, EMPTY, listeners, read(), slugs, subscribe(), onStorage(), useCompare() (+1 more)

### Community 87 - "profile/page.tsx"
Cohesion: 0.10
Nodes (27): docTypes, genders, profileSchema, Result, saveProfile(), uploadSchema, Card(), Content() (+19 more)

## Knowledge Gaps
- **27 isolated node(s):** `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job`, `src/config/security.ts (rate limit enforcement)`, `src/config/site.ts (contact details)` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 448 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `partners/page.tsx`, `rate-limit.ts`, `(site)/offers/page.tsx`, `photo-uploader.tsx`, `app/layout.tsx`, `confirm.ts`, `desktop-hero.tsx`, `(site)/layout.tsx`, `db.ts`, `storage/index.ts`, `holidays/[slug]/page.tsx`, `tokens/page.tsx`, `cn`, `group-trips/[slug]/page.tsx`, `(site)/group-trips/page.tsx`, `(site)/offers/page.tsx`, `EmptyState`, `partners/actions.ts`, `offers-carousel.tsx`, `(site)/page.tsx`, `Runtime Dependencies`, `account/bookings/page.tsx`, `formatINR`, `clerk/route.ts`, `Dev Dependencies`, `invoice/page.tsx`, `account/page.tsx`, `group-trips.ts`, `payment-actions.ts`, `mobile-navbar.tsx`, `site.ts`, `holidays/page.tsx`, `types.ts`, `checkout-form.tsx`, `package-details.ts`, `package-form.tsx`, `admin/bookings/actions.ts`, `travel-partner-banner.tsx`, `offer-form.tsx`, `Skeleton`, `saved-list.tsx`, `booking-search.tsx`, `seasonal-offers.tsx`, `button.tsx`, `env-check.ts`, `maintenance.ts`, `apple-icon.tsx`, `compare-store.ts`, `profile/page.tsx`?**
  _High betweenness centrality (0.251) - this node is a cross-community bridge._
- **What connects `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `partners/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `partners/page.tsx`, `(site)/offers/page.tsx`, `photo-uploader.tsx`, `app/layout.tsx`, `chat/actions.ts`, `(site)/layout.tsx`, `next`, `holidays/[slug]/page.tsx`, `tokens/page.tsx`, `(site)/group-trips/page.tsx`, `(site)/offers/page.tsx`, `partners/actions.ts`, `offers-carousel.tsx`, `(site)/page.tsx`, `Runtime Dependencies`, `partner-buttons.tsx`, `account/bookings/page.tsx`, `formatINR`, `clerk/route.ts`, `Dev Dependencies`, `invoice/page.tsx`, `account/page.tsx`, `payment-actions.ts`, `mobile-navbar.tsx`, `holidays/page.tsx`, `types.ts`, `checkout-form.tsx`, `Select`, `package-details.ts`, `package-form.tsx`, `admin/bookings/actions.ts`, `offer-form.tsx`, `Skeleton`, `saved-list.tsx`, `booking-search.tsx`, `seasonal-offers.tsx`, `button.tsx`, `compare-store.ts`, `profile/page.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `rate-limit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11051693404634581 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `partners/page.tsx`, `(site)/offers/page.tsx`, `chat/actions.ts`, `desktop-hero.tsx`, `(site)/layout.tsx`, `next`, `holidays/[slug]/page.tsx`, `tokens/page.tsx`, `(site)/group-trips/page.tsx`, `(site)/offers/page.tsx`, `partners/actions.ts`, `offers-carousel.tsx`, `(site)/page.tsx`, `partner-buttons.tsx`, `account/bookings/page.tsx`, `formatINR`, `account/page.tsx`, `mobile-navbar.tsx`, `site.ts`, `types.ts`, `checkout-form.tsx`, `Select`, `package-form.tsx`, `offer-form.tsx`, `Skeleton`, `saved-list.tsx`, `PackageForm`, `booking-search.tsx`, `seasonal-offers.tsx`, `button.tsx`, `compare-store.ts`, `profile/page.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `(site)/offers/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12912912912912913 - nodes in this community are weakly interconnected._