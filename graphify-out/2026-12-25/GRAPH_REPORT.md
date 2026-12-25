# Graph Report - xoxo_travels  (2026-12-25)

## Corpus Check
- 324 files · ~111,924 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .woff2 4, .woff 4, (none) 1)

## Summary
- 1572 nodes · 5357 edges · 76 communities (62 shown, 14 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 157,611 input · 0 output

## Graph Freshness
- Built from commit: `f650631d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- partners/page.tsx
- payment-actions.ts
- (site)/offers/page.tsx
- bookings.ts
- realtime/index.ts
- app/layout.tsx
- chat/actions.ts
- formatINR
- types.ts
- doodles.tsx
- Button
- db.ts
- storage/index.ts
- (site)/offers/page.tsx
- holidays/[slug]/page.tsx
- next
- UI Kit and Tokens
- group-trips/[slug]/page.tsx
- checkout-form.tsx
- (site)/group-trips/page.tsx
- cn
- (site)/page.tsx
- partners/actions.ts
- package-form.tsx
- checkout/page.tsx
- Homepage Booking Search
- Runtime Dependencies
- partner-buttons.tsx
- getCurrentUser
- group-trips/[slug]/page.tsx
- clerk/route.ts
- Dev Dependencies
- Admin Loading States
- Offers Carousel and Motion
- my-trips.tsx
- TypeScript Config
- Saved Destinations
- auth-buttons.tsx
- (site)/layout.tsx
- Go-Live Guide
- NPM Scripts
- seasonal-offers.tsx
- holidays/page.tsx
- Geo Distance Matching
- checkout.ts
- config.ts
- confirm.ts
- apple-icon.tsx
- Search Labels and Media
- invoice/page.tsx
- reportError
- (site)/destinations/page.tsx
- Button Component
- ESLint Config
- Next.js Agent Notes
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
- group-trips.ts
- env-check.ts
- admin/layout.tsx
- compare-store.ts
- account/page.tsx

## God Nodes (most connected - your core abstractions)
1. `next` - 151 edges
2. `cn()` - 146 edges
3. `Button()` - 111 edges
4. `formatINR()` - 90 edges
5. `react` - 81 edges
6. `db` - 56 edges
7. `Badge()` - 54 edges
8. `getCurrentUser` - 48 edges
9. `adminOr404()` - 44 edges
10. `AdminHeader()` - 41 edges

## Surprising Connections (you probably didn't know these)
- `SignInPage()` --calls--> `AuthSetupNotice()`  [EXTRACTED]
  _to_delete_old/sign-in/[[...sign-in]]/page.tsx → src/components/auth/auth-setup-notice.tsx
- `SignUpPage()` --calls--> `AuthSetupNotice()`  [EXTRACTED]
  _to_delete_old/sign-up/[[...sign-up]]/page.tsx → src/components/auth/auth-setup-notice.tsx
- `Page()` --calls--> `PagePlaceholder()`  [EXTRACTED]
  _to_delete_old/_to_delete_sign-in-page.tsx → src/components/layout/page-placeholder.tsx
- `runMock()` --calls--> `mockPayment()`  [EXTRACTED]
  src/components/checkout/use-payment.ts → src/app/(site)/checkout/payment-actions.ts
- `AdminLoading()` --calls--> `Skeleton()`  [EXTRACTED]
  src/app/admin/loading.tsx → src/components/ui/skeleton.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Production third-party services for go-live** — docs_go_live_supabase, docs_go_live_clerk, docs_go_live_razorpay, docs_go_live_resend, docs_go_live_cloudflare_r2, docs_go_live_ably, docs_go_live_upstash, docs_go_live_sentry [EXTRACTED 0.95]

## Communities (76 total, 14 thin omitted)

### Community 0 - "partners/page.tsx"
Cohesion: 0.14
Nodes (25): Content(), date(), Empty(), Matches(), MatchesHeading(), MatchesSkeleton(), metadata, Notice() (+17 more)

### Community 1 - "payment-actions.ts"
Cohesion: 0.05
Nodes (59): nextConfig, mockPayment(), orderIdSchema, outcome(), ownedOrder(), PaymentOutcome, PaymentStop, reportPaymentFailed() (+51 more)

### Community 2 - "(site)/offers/page.tsx"
Cohesion: 0.15
Nodes (22): AboutPage(), metadata, pillars, values, CancellationPolicy(), metadata, metadata, PrivacyPolicy() (+14 more)

### Community 3 - "bookings.ts"
Cohesion: 0.16
Nodes (17): authorized(), GET(), addDays(), BookingStatusView, BookingView, getBookingById(), include, iso() (+9 more)

### Community 4 - "realtime/index.ts"
Cohesion: 0.22
Nodes (15): GET(), ablyKey(), connectUrl(), g, localBus, publish(), real(), RealtimeEvent (+7 more)

### Community 5 - "app/layout.tsx"
Cohesion: 0.15
Nodes (14): GlobalError(), metadata, RootLayout(), viewport, SiteError(), ErrorListener(), bricolage, bricolageRupee (+6 more)

### Community 6 - "chat/actions.ts"
Cohesion: 0.14
Nodes (27): access(), connectChat(), imagePrefix(), markRead(), requestChatImage(), sendMessage(), ChatRoom(), onPhoto() (+19 more)

### Community 7 - "formatINR"
Cohesion: 0.16
Nodes (18): cancelBooking(), completeRefund(), load(), Loaded, notify(), reference, refundOwedPayment(), Result (+10 more)

### Community 8 - "types.ts"
Cohesion: 0.08
Nodes (40): all, PACKAGES, REVIEWS, EditPackage(), metadata, generateMetadata(), DESTINATIONS, getDestinationBySlug() (+32 more)

### Community 9 - "doodles.tsx"
Cohesion: 0.20
Nodes (12): BURST, HandArrow(), P, Squiggle(), stroke, AVATAR_TONES, Avatars(), TravelPartnerBanner() (+4 more)

### Community 10 - "Button"
Cohesion: 0.06
Nodes (86): AdminBookings(), metadata, STATUSES, AdminBooking(), metadata, Row(), AdminCustomer(), metadata (+78 more)

### Community 11 - "db.ts"
Cohesion: 0.10
Nodes (31): zod, removePhotoAdmin(), setDiscoverableAdmin(), deleteDestination(), refresh(), Result, saveDestination(), schema (+23 more)

### Community 12 - "storage/index.ts"
Cohesion: 0.06
Nodes (74): reviewVerification(), AdminVerifications(), docLabel(), metadata, GET(), TYPES, GET(), TYPES (+66 more)

### Community 13 - "(site)/offers/page.tsx"
Cohesion: 0.15
Nodes (15): metadata, OffersPage(), till, contact, metadata, slabs, SupportPage(), documents (+7 more)

### Community 14 - "holidays/[slug]/page.tsx"
Cohesion: 0.09
Nodes (30): DestinationPage(), ComparePage(), INCLUSIONS, metadata, Row(), Table(), Cross(), generateMetadata() (+22 more)

### Community 15 - "next"
Cohesion: 0.22
Nodes (10): next, Wordmark(), social, footerNav, mainNav, ChromeLink, desktopNav, drawerNav (+2 more)

### Community 16 - "UI Kit and Tokens"
Cohesion: 0.13
Nodes (20): metadata, Page(), Loading(), Loading(), VerifiedBadge(), Card(), CardBody(), CardMedia() (+12 more)

### Community 17 - "group-trips/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): alt, contentType, Image(), size, alt, contentType, generateStaticParams(), Image() (+22 more)

### Community 18 - "checkout-form.tsx"
Cohesion: 0.10
Nodes (27): AlreadySettled, applyCoupon(), bookingSchema, BookingState, CouponState, createBooking(), makeReference(), person (+19 more)

### Community 19 - "(site)/group-trips/page.tsx"
Cohesion: 0.18
Nodes (15): Grid(), GroupTripsPage(), metadata, monthChip(), Results(), STYLES, Chip, FilterChips() (+7 more)

### Community 20 - "cn"
Cohesion: 0.16
Nodes (12): react, AutoScroller(), Tone, tones, ArrowButton(), Carousel(), Rail(), Reveal() (+4 more)

### Community 21 - "(site)/page.tsx"
Cohesion: 0.19
Nodes (21): lucide-react, HomePage(), jsonLd, metadata, CustomerReviews(), fmt(), month, DestinationGrid() (+13 more)

### Community 22 - "partners/actions.ts"
Cohesion: 0.23
Nodes (17): checkTrip(), declareTrip(), endTrip(), me(), readyUser(), reasons, respondRequest(), Result (+9 more)

### Community 23 - "package-form.tsx"
Cohesion: 0.05
Nodes (57): DestinationInput, TripInput, OfferInput, daySchema, deletePackage(), PackageInput, packageSchema, savePackage() (+49 more)

### Community 24 - "checkout/page.tsx"
Cohesion: 0.25
Nodes (15): ChatPage(), metadata, Room(), ChatListPage(), List(), metadata, Lists(), metadata (+7 more)

### Community 25 - "Homepage Booking Search"
Cohesion: 0.17
Nodes (16): ArtPicture(), BookingSearch(), onTabKey(), pick(), submit(), DesktopHero(), CompassDoodle(), SunDoodle() (+8 more)

### Community 26 - "Runtime Dependencies"
Cohesion: 0.09
Nodes (23): dependencies, aws4fetch@1.0.20, @clerk/nextjs@^7.10.0, clsx@^2.1.1, lucide-react@^1.87.0, next@16.4.6, pg@^8.23.1, @prisma/adapter-pg@^7.10.1 (+15 more)

### Community 27 - "partner-buttons.tsx"
Cohesion: 0.16
Nodes (24): blockUser(), reportUser(), withdrawRequest(), DiscoverableToggle(), Err(), RequestButton(), RespondButtons(), SafetyMenu() (+16 more)

### Community 28 - "getCurrentUser"
Cohesion: 0.23
Nodes (13): cell(), GET(), acceptTerms(), AcceptTermsPage(), Content(), metadata, AcceptTerms(), submit() (+5 more)

### Community 29 - "group-trips/[slug]/page.tsx"
Cohesion: 0.24
Nodes (12): Cross(), GroupTripPage(), Section(), sections, Tick(), GroupBookingBox(), GroupMobileBar(), Props (+4 more)

### Community 30 - "clerk/route.ts"
Cohesion: 0.33
Nodes (9): deletedUserSchema, envelopeSchema, POST(), userDataSchema, deleteAccount(), emailSchema, normalizeEmail(), roleForEmail() (+1 more)

### Community 31 - "Dev Dependencies"
Cohesion: 0.12
Nodes (22): devDependencies, prisma@^7.10.1, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@^4.23.15, @types/node@^20, @types/pg@^8.23.1, @types/react@^19 (+14 more)

### Community 33 - "Offers Carousel and Motion"
Cohesion: 0.21
Nodes (15): PalmDoodle(), StampRing(), Starburst(), ArrowButton(), Campaign, Cta(), DesktopBanner(), DesktopCarousel() (+7 more)

### Community 34 - "my-trips.tsx"
Cohesion: 0.28
Nodes (7): dLong, dShort, EndTrip(), MyTrips(), status(), TripInitial, MyTrip

### Community 35 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "Saved Destinations"
Cohesion: 0.30
Nodes (9): metadata, SavedPage(), SaveButton(), SavedList(), EMPTY, read(), subscribe(), toggleSaved() (+1 more)

### Community 37 - "auth-buttons.tsx"
Cohesion: 0.39
Nodes (7): AuthButtons(), readSignedIn(), subscribe(), useSignedIn(), DesktopNavbar(), active(), under()

### Community 38 - "(site)/layout.tsx"
Cohesion: 0.25
Nodes (11): SiteLayout(), Footer(), FooterGate(), MobileBottomNav(), tabs, MobileNavbar(), Navbar(), useScrolled() (+3 more)

### Community 39 - "Go-Live Guide"
Cohesion: 0.15
Nodes (16): Ably live chat, Clerk production auth, Cloudflare R2 file storage, Going live: XOXO Travels on Vercel, /api/health endpoint, src/config/invoice.ts (GST details), /api/cron/maintenance nightly job, Post-first-deploy checklist (+8 more)

### Community 40 - "NPM Scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:env, db:deploy, db:generate, db:migrate, db:push, db:seed (+8 more)

### Community 41 - "seasonal-offers.tsx"
Cohesion: 0.36
Nodes (5): CouponCode(), Sparkle(), dLong, SeasonalOffers(), TONES

### Community 42 - "holidays/page.tsx"
Cohesion: 0.17
Nodes (12): Loading(), FILTER_GROUPS, Grid(), HolidaysPage(), metadata, REGIONS, Results(), THEMES (+4 more)

### Community 43 - "Geo Distance Matching"
Cohesion: 0.15
Nodes (21): boundingBox(), haversineKm(), rad(), roughDistance(), closestPerTraveller(), Point, sharedDays(), Span (+13 more)

### Community 44 - "checkout.ts"
Cohesion: 0.09
Nodes (26): DESTINATIONS, OFFERS, TRIPS, db, appliesTo(), BookingReader, checkCoupon(), CheckoutItem (+18 more)

### Community 45 - "config.ts"
Cohesion: 0.17
Nodes (18): @clerk/nextjs, CheckoutContent(), CheckoutPage(), CheckoutSkeleton(), metadata, metadata, SignInPage(), metadata (+10 more)

### Community 46 - "confirm.ts"
Cohesion: 0.45
Nodes (5): server-only, ensureInvoiceNumber(), markPaid(), lockBooking(), lockGroupTrip()

### Community 50 - "Search Labels and Media"
Cohesion: 0.25
Nodes (7): motion@^15.0.1, motion, Labels, LABELS, TabId, TABS, popularDestinations

### Community 51 - "invoice/page.tsx"
Cohesion: 0.23
Nodes (12): Invoice(), InvoicePage(), metadata, money(), PrintButton(), financialYear(), invoice, ones (+4 more)

### Community 52 - "reportError"
Cohesion: 0.18
Nodes (19): eventSchema, paymentEntity, POST(), refundFailed(), alertStaff(), esc(), buildEnvelope(), Dsn (+11 more)

### Community 55 - "(site)/destinations/page.tsx"
Cohesion: 0.39
Nodes (6): DestinationsPage(), GridSkeleton(), metadata, Results(), Search, DestinationCard()

### Community 56 - "Button Component"
Cohesion: 0.25
Nodes (7): ButtonProps, CommonProps, LinkProps, Size, sizes, Variant, variants

### Community 57 - "ESLint Config"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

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

### Community 77 - "group-trips.ts"
Cohesion: 0.22
Nodes (17): EditTrip(), iso(), metadata, buildTripDetail(), byDate(), fetchUpcoming(), getGroupTripBySlug(), getGroupTripDetail() (+9 more)

### Community 79 - "env-check.ts"
Cohesion: 0.19
Nodes (12): dotenv@^17.4.2, dotenv, problems, onRequestError(), register(), checkProductionEnv(), need(), v() (+4 more)

### Community 80 - "admin/layout.tsx"
Cohesion: 0.22
Nodes (11): AdminLayout(), Gate(), metadata, ClerkLayout(), AdminNav(), AdminUser(), links, AuthProvider() (+3 more)

### Community 82 - "compare-store.ts"
Cohesion: 0.21
Nodes (9): COMPARE_MAX, EMPTY, listeners, read(), slugs, subscribe(), onStorage(), useCompare() (+1 more)

### Community 87 - "account/page.tsx"
Cohesion: 0.14
Nodes (20): submitReview(), BookingsPage(), dates(), List(), metadata, AccountPage(), Card(), Dashboard() (+12 more)

## Knowledge Gaps
- **27 isolated node(s):** `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job`, `src/config/security.ts (rate limit enforcement)`, `src/config/site.ts (contact details)` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 436 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `partners/page.tsx`, `payment-actions.ts`, `(site)/offers/page.tsx`, `bookings.ts`, `app/layout.tsx`, `formatINR`, `types.ts`, `doodles.tsx`, `Button`, `db.ts`, `storage/index.ts`, `(site)/offers/page.tsx`, `holidays/[slug]/page.tsx`, `UI Kit and Tokens`, `group-trips/[slug]/page.tsx`, `checkout-form.tsx`, `(site)/group-trips/page.tsx`, `cn`, `(site)/page.tsx`, `package-form.tsx`, `checkout/page.tsx`, `Homepage Booking Search`, `Runtime Dependencies`, `partner-buttons.tsx`, `getCurrentUser`, `group-trips/[slug]/page.tsx`, `clerk/route.ts`, `Dev Dependencies`, `Offers Carousel and Motion`, `my-trips.tsx`, `Saved Destinations`, `(site)/layout.tsx`, `seasonal-offers.tsx`, `holidays/page.tsx`, `checkout.ts`, `config.ts`, `confirm.ts`, `apple-icon.tsx`, `Search Labels and Media`, `invoice/page.tsx`, `reportError`, `(site)/destinations/page.tsx`, `Button Component`, `group-trips.ts`, `env-check.ts`, `admin/layout.tsx`, `compare-store.ts`, `account/page.tsx`?**
  _High betweenness centrality (0.287) - this node is a cross-community bridge._
- **What connects `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `partners/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `partners/page.tsx`, `(site)/offers/page.tsx`, `chat/actions.ts`, `doodles.tsx`, `Button`, `(site)/offers/page.tsx`, `holidays/[slug]/page.tsx`, `next`, `UI Kit and Tokens`, `checkout-form.tsx`, `(site)/group-trips/page.tsx`, `(site)/page.tsx`, `package-form.tsx`, `checkout/page.tsx`, `Homepage Booking Search`, `partner-buttons.tsx`, `group-trips/[slug]/page.tsx`, `Offers Carousel and Motion`, `my-trips.tsx`, `Saved Destinations`, `auth-buttons.tsx`, `(site)/layout.tsx`, `seasonal-offers.tsx`, `holidays/page.tsx`, `Search Labels and Media`, `(site)/destinations/page.tsx`, `Button Component`, `admin/layout.tsx`, `compare-store.ts`, `account/page.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `payment-actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05031645569620253 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `partners/page.tsx`, `payment-actions.ts`, `(site)/offers/page.tsx`, `app/layout.tsx`, `chat/actions.ts`, `Button`, `storage/index.ts`, `(site)/offers/page.tsx`, `holidays/[slug]/page.tsx`, `next`, `UI Kit and Tokens`, `checkout-form.tsx`, `(site)/group-trips/page.tsx`, `(site)/page.tsx`, `package-form.tsx`, `checkout/page.tsx`, `Runtime Dependencies`, `partner-buttons.tsx`, `getCurrentUser`, `group-trips/[slug]/page.tsx`, `Dev Dependencies`, `Offers Carousel and Motion`, `my-trips.tsx`, `Saved Destinations`, `auth-buttons.tsx`, `(site)/layout.tsx`, `seasonal-offers.tsx`, `holidays/page.tsx`, `config.ts`, `Search Labels and Media`, `invoice/page.tsx`, `(site)/destinations/page.tsx`, `Button Component`, `admin/layout.tsx`, `compare-store.ts`, `account/page.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `(site)/offers/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14942528735632185 - nodes in this community are weakly interconnected._