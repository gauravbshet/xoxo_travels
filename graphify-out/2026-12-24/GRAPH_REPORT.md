# Graph Report - xoxo_travels  (2026-12-16)

## Corpus Check
- 307 files · ~104,645 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .woff2 4, .woff 4, (none) 1)

## Summary
- 1521 nodes · 5106 edges · 82 communities (68 shown, 14 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 157,611 input · 0 output

## Graph Freshness
- Built from commit: `ac7a8425`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- storage/index.ts
- payment-actions.ts
- Content Pages
- bookings.ts
- package-details.ts
- Monitoring and Cron
- Chat Actions and Room
- Admin Refunds and Ledger
- Holiday Listing and Compare
- group-trips/actions.ts
- format.ts
- requests/page.tsx
- profile/actions.ts
- (site)/group-trips/page.tsx
- Package Detail Page
- Security and Rate Limits
- UI Kit and Tokens
- group-trips/[slug]/page.tsx
- Coupons and Prisma Mappers
- offer-form.tsx
- Carousel and Review Form
- (site)/page.tsx
- Partner Matching Actions
- admin/trip-form.tsx
- package-form.tsx
- Homepage Booking Search
- Runtime Dependencies
- admin/layout.tsx
- getCurrentUser
- confirm.ts
- Field
- Dev Dependencies
- Admin Loading States
- Offers Carousel and Motion
- booking-confirmed.ts
- TypeScript Config
- Saved Destinations
- Realtime (Ably and SSE)
- partners/page.tsx
- Go-Live Guide
- NPM Scripts
- profile/page.tsx
- destinations.ts
- Geo Distance Matching
- Doodles and Partner Banner
- Photo
- Env Check and Instrumentation
- group-trips.ts
- partner-buttons.tsx
- server.ts
- Search Labels and Media
- invoice/page.tsx
- Prisma and Dotenv Config
- checkout-form.tsx
- partner-card.tsx
- promos.ts
- Button Component
- ESLint Config
- Next.js Agent Notes
- Apple Icon
- my-trips.tsx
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
- mappers.ts
- track-view.tsx
- Skeleton
- (site)/destinations/page.tsx
- uploads.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 146 edges
2. `cn()` - 144 edges
3. `Button()` - 108 edges
4. `formatINR()` - 87 edges
5. `react` - 78 edges
6. `Badge()` - 54 edges
7. `db` - 53 edges
8. `adminOr404()` - 44 edges
9. `getCurrentUser` - 44 edges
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
- `runMock()` --calls--> `mockPayment()`  [EXTRACTED]
  src/components/checkout/use-payment.ts → src/app/(site)/checkout/payment-actions.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Production third-party services for go-live** — docs_go_live_supabase, docs_go_live_clerk, docs_go_live_razorpay, docs_go_live_resend, docs_go_live_cloudflare_r2, docs_go_live_ably, docs_go_live_upstash, docs_go_live_sentry [EXTRACTED 0.95]

## Communities (82 total, 14 thin omitted)

### Community 0 - "storage/index.ts"
Cohesion: 0.20
Nodes (25): GET(), TYPES, GET(), TYPES, PUT(), assertKey(), cfg(), createUpload() (+17 more)

### Community 1 - "payment-actions.ts"
Cohesion: 0.13
Nodes (27): mockPayment(), orderIdSchema, outcome(), ownedOrder(), PaymentOutcome, PaymentStop, reportPaymentFailed(), startPayment() (+19 more)

### Community 2 - "Content Pages"
Cohesion: 0.10
Nodes (40): AboutPage(), metadata, pillars, values, metadata, OffersPage(), till, CancellationPolicy() (+32 more)

### Community 3 - "bookings.ts"
Cohesion: 0.35
Nodes (10): addDays(), BookingStatusView, getBookingById(), getBookingForUser(), getBookingsForUser(), include, iso(), Row (+2 more)

### Community 4 - "package-details.ts"
Cohesion: 0.17
Nodes (19): CustomerReviews(), fmt(), month, toReview(), buildDetail(), generated(), getPackageDetail(), STAY_CATEGORY (+11 more)

### Community 5 - "Monitoring and Cron"
Cohesion: 0.15
Nodes (14): GlobalError(), metadata, RootLayout(), viewport, SiteError(), ErrorListener(), bricolage, bricolageRupee (+6 more)

### Community 6 - "Chat Actions and Room"
Cohesion: 0.18
Nodes (21): access(), connectChat(), imagePrefix(), markRead(), requestChatImage(), sendMessage(), ChatRoom(), onPhoto() (+13 more)

### Community 7 - "Admin Refunds and Ledger"
Cohesion: 0.21
Nodes (15): addNote(), append(), cancelBooking(), load(), Loaded, notify(), reference, refundOwedPayment() (+7 more)

### Community 8 - "Holiday Listing and Compare"
Cohesion: 0.19
Nodes (15): Grid(), HolidaysPage(), metadata, REGIONS, Results(), THEMES, DEFS, toPackage() (+7 more)

### Community 9 - "group-trips/actions.ts"
Cohesion: 0.16
Nodes (17): deleteDestination(), DestinationInput, refresh(), Result, saveDestination(), schema, day, schema (+9 more)

### Community 10 - "format.ts"
Cohesion: 0.05
Nodes (100): next, AdminBookings(), metadata, STATUSES, AdminBooking(), metadata, Row(), setDiscoverableAdmin() (+92 more)

### Community 11 - "requests/page.tsx"
Cohesion: 0.31
Nodes (10): ChatPage(), metadata, Room(), Lists(), metadata, RequestsPage(), Avatar(), PersonLine() (+2 more)

### Community 12 - "profile/actions.ts"
Cohesion: 0.15
Nodes (22): checkUpload(), confirmPhoto(), docTypes, genders, idBlocked(), me(), profileSchema, removePhoto() (+14 more)

### Community 13 - "(site)/group-trips/page.tsx"
Cohesion: 0.18
Nodes (14): Grid(), GroupTripsPage(), metadata, monthChip(), Results(), STYLES, GroupTripCard(), Chip (+6 more)

### Community 14 - "Package Detail Page"
Cohesion: 0.17
Nodes (18): Cross(), generateMetadata(), inclusionLabel, PackagePage(), Section(), sections, Tick(), BookingBox() (+10 more)

### Community 15 - "Security and Rate Limits"
Cohesion: 0.11
Nodes (23): nextConfig, cspMode, RateRule, rateRules, requireUpstashInProduction, g, hit(), ipFrom() (+15 more)

### Community 16 - "UI Kit and Tokens"
Cohesion: 0.17
Nodes (17): metadata, Page(), Card(), CardBody(), CardMedia(), CardProps, Counter(), Ctx (+9 more)

### Community 17 - "group-trips/[slug]/page.tsx"
Cohesion: 0.07
Nodes (43): alt, contentType, Image(), size, alt, contentType, generateStaticParams(), Image() (+35 more)

### Community 18 - "Coupons and Prisma Mappers"
Cohesion: 0.12
Nodes (18): all, DESTINATIONS, OFFERS, PACKAGES, REVIEWS, TRIPS, db, appliesTo() (+10 more)

### Community 19 - "offer-form.tsx"
Cohesion: 0.20
Nodes (12): setTripActive(), deleteOffer(), OfferInput, saveOffer(), schema, SaveMessage(), num(), OfferForm() (+4 more)

### Community 20 - "Carousel and Review Form"
Cohesion: 0.17
Nodes (12): react, AutoScroller(), Tone, tones, ArrowButton(), Carousel(), CopyCode(), Reveal() (+4 more)

### Community 21 - "(site)/page.tsx"
Cohesion: 0.17
Nodes (21): lucide-react, HomePage(), jsonLd, metadata, CouponCode(), DestinationGrid(), PICKS, dShort (+13 more)

### Community 22 - "Partner Matching Actions"
Cohesion: 0.15
Nodes (22): blockUser(), checkTrip(), declareTrip(), me(), readyUser(), reasons, reportUser(), respondRequest() (+14 more)

### Community 23 - "admin/trip-form.tsx"
Cohesion: 0.12
Nodes (18): deleteTrip(), saveTrip(), TripInput, cap(), CheckGroup(), Day, DaysEditor(), MEAL_OPTIONS (+10 more)

### Community 24 - "package-form.tsx"
Cohesion: 0.16
Nodes (17): daySchema, deletePackage(), PackageInput, packageSchema, savePackage(), SaveResult, setPackageActive(), lines() (+9 more)

### Community 25 - "Homepage Booking Search"
Cohesion: 0.18
Nodes (16): ArtPicture(), BookingSearch(), onTabKey(), pick(), submit(), DesktopHero(), CompassDoodle(), Sparkle() (+8 more)

### Community 26 - "Runtime Dependencies"
Cohesion: 0.09
Nodes (22): dependencies, aws4fetch@1.0.20, clsx@^2.1.1, lucide-react@^1.87.0, next@16.4.6, pg@^8.23.1, @prisma/adapter-pg@^7.10.1, @prisma/client@^7.10.1 (+14 more)

### Community 27 - "admin/layout.tsx"
Cohesion: 0.05
Nodes (57): @clerk/nextjs@^7.10.0, @clerk/nextjs, AdminLayout(), Gate(), metadata, ClerkLayout(), metadata, SignInPage() (+49 more)

### Community 28 - "getCurrentUser"
Cohesion: 0.09
Nodes (38): zod, cell(), GET(), deletedUserSchema, envelopeSchema, POST(), userDataSchema, ChatListPage() (+30 more)

### Community 29 - "confirm.ts"
Cohesion: 0.26
Nodes (11): server-only, eventSchema, paymentEntity, POST(), takenSeats(), markFailed(), markPaid(), lockBooking() (+3 more)

### Community 30 - "Field"
Cohesion: 0.15
Nodes (16): joinWaitlist(), schema, WaitlistState, initial, WaitlistForm(), Loc, TripForm(), Chips() (+8 more)

### Community 31 - "Dev Dependencies"
Cohesion: 0.13
Nodes (20): devDependencies, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@^4.23.15, @types/node@^20, @types/pg@^8.23.1, @types/react@^19, @types/react-dom@^19 (+12 more)

### Community 33 - "Offers Carousel and Motion"
Cohesion: 0.18
Nodes (18): BURST, P, PalmDoodle(), StampRing(), Starburst(), stroke, SunDoodle(), ArrowButton() (+10 more)

### Community 34 - "booking-confirmed.ts"
Cohesion: 0.39
Nodes (7): bookingConfirmedEmail(), dates(), esc(), sendBookingConfirmation(), Email, real(), sendEmail()

### Community 35 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "Saved Destinations"
Cohesion: 0.28
Nodes (10): metadata, SavedPage(), SaveButton(), SavedList(), searchDestinations(), EMPTY, read(), subscribe() (+2 more)

### Community 37 - "Realtime (Ably and SSE)"
Cohesion: 0.22
Nodes (15): GET(), ablyKey(), connectUrl(), g, localBus, publish(), real(), RealtimeEvent (+7 more)

### Community 38 - "partners/page.tsx"
Cohesion: 0.14
Nodes (25): Content(), date(), Empty(), Matches(), MatchesHeading(), MatchesSkeleton(), metadata, Notice() (+17 more)

### Community 39 - "Go-Live Guide"
Cohesion: 0.15
Nodes (16): Ably live chat, Clerk production auth, Cloudflare R2 file storage, Going live: XOXO Travels on Vercel, /api/health endpoint, src/config/invoice.ts (GST details), /api/cron/maintenance nightly job, Post-first-deploy checklist (+8 more)

### Community 40 - "NPM Scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:env, db:deploy, db:generate, db:migrate, db:push, db:seed (+8 more)

### Community 41 - "profile/page.tsx"
Cohesion: 0.21
Nodes (12): Card(), Content(), metadata, missingLabel, ProfilePage(), PhotoUploader(), VerificationCard(), GenderValue (+4 more)

### Community 42 - "destinations.ts"
Cohesion: 0.29
Nodes (9): DestinationPage(), generateMetadata(), DESTINATIONS, getDestinationBySlug(), getPopularDestinations(), include, toDestination(), getPackagesByDestination() (+1 more)

### Community 43 - "Geo Distance Matching"
Cohesion: 0.14
Nodes (23): boundingBox(), haversineKm(), rad(), roughDistance(), closestPerTraveller(), Point, sharedDays(), Span (+15 more)

### Community 44 - "Doodles and Partner Banner"
Cohesion: 0.27
Nodes (9): HandArrow(), Squiggle(), AVATAR_TONES, Avatars(), TravelPartnerBanner(), Pressable(), CommunityPhoto, PartnerPreview (+1 more)

### Community 45 - "Photo"
Cohesion: 0.24
Nodes (8): ComparePage(), INCLUSIONS, metadata, Row(), Table(), Gallery(), Photo(), getPackagesBySlugs()

### Community 46 - "Env Check and Instrumentation"
Cohesion: 0.23
Nodes (10): problems, onRequestError(), register(), checkProductionEnv(), need(), v(), EnvProblem, formatProblems() (+2 more)

### Community 47 - "group-trips.ts"
Cohesion: 0.21
Nodes (16): EditTrip(), iso(), metadata, buildTripDetail(), byDate(), fetchUpcoming(), getUpcomingGroupTrips(), GroupTripFilters (+8 more)

### Community 48 - "partner-buttons.tsx"
Cohesion: 0.40
Nodes (8): withdrawRequest(), DiscoverableToggle(), Err(), RequestButton(), RespondButtons(), State, useAction(), WithdrawButton()

### Community 49 - "server.ts"
Cohesion: 0.19
Nodes (15): authorized(), GET(), dayStart(), runMaintenance(), buildEnvelope(), Dsn, ErrorContext, frames() (+7 more)

### Community 50 - "Search Labels and Media"
Cohesion: 0.22
Nodes (8): motion@^15.0.1, motion, CITIES, Labels, LABELS, Quote, TabId, TABS

### Community 51 - "invoice/page.tsx"
Cohesion: 0.24
Nodes (13): Invoice(), InvoicePage(), metadata, money(), PrintButton(), financialYear(), invoice, ensureInvoiceNumber() (+5 more)

### Community 52 - "Prisma and Dotenv Config"
Cohesion: 0.29
Nodes (6): dotenv@^17.4.2, prisma@^7.10.1, dotenv, prisma, create(), isValidPostgresUrl()

### Community 53 - "checkout-form.tsx"
Cohesion: 0.10
Nodes (30): AlreadySettled, applyCoupon(), bookingSchema, BookingState, CouponState, createBooking(), makeReference(), person (+22 more)

### Community 54 - "partner-card.tsx"
Cohesion: 0.23
Nodes (12): SafetyMenu(), Block(), cap(), Chips(), dLong, dShort, PartnerCard(), Photo() (+4 more)

### Community 55 - "promos.ts"
Cohesion: 0.24
Nodes (9): TAGS, appliesToLabel, getActiveOffers(), Offer, getPromoSlides(), offPct(), PromoSlide, scopeHref (+1 more)

### Community 56 - "Button Component"
Cohesion: 0.25
Nodes (7): ButtonProps, CommonProps, LinkProps, Size, sizes, Variant, variants

### Community 57 - "ESLint Config"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 58 - "Next.js Agent Notes"
Cohesion: 0.50
Nodes (4): Next.js Agent Rules (breaking changes, read node_modules docs), next/font (Geist), Next.js (create-next-app project), Vercel deployment

### Community 60 - "my-trips.tsx"
Cohesion: 0.26
Nodes (10): endTrip(), dLong, dShort, EndTrip(), MyTrips(), status(), TripInitial, ConfirmButton() (+2 more)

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

### Community 77 - "mappers.ts"
Cohesion: 0.22
Nodes (3): iso(), toOffer(), TripStyle

### Community 78 - "track-view.tsx"
Cohesion: 0.53
Nodes (4): TrackView(), readViewed(), recordViewed(), Viewed

### Community 79 - "Skeleton"
Cohesion: 0.39
Nodes (5): Loading(), Loading(), Loading(), CardSkeleton(), Skeleton()

### Community 80 - "(site)/destinations/page.tsx"
Cohesion: 0.39
Nodes (6): DestinationsPage(), GridSkeleton(), metadata, Results(), Search, DestinationCard()

### Community 81 - "uploads.ts"
Cohesion: 0.60
Nodes (4): Bucket, ownsKey(), sniff(), verifyUpload()

## Knowledge Gaps
- **27 isolated node(s):** `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job`, `src/config/security.ts (rate limit enforcement)`, `src/config/site.ts (contact details)` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 428 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `format.ts` to `storage/index.ts`, `payment-actions.ts`, `Content Pages`, `package-details.ts`, `Monitoring and Cron`, `Admin Refunds and Ledger`, `Holiday Listing and Compare`, `group-trips/actions.ts`, `requests/page.tsx`, `profile/actions.ts`, `(site)/group-trips/page.tsx`, `Package Detail Page`, `Security and Rate Limits`, `UI Kit and Tokens`, `group-trips/[slug]/page.tsx`, `offer-form.tsx`, `Carousel and Review Form`, `(site)/page.tsx`, `Partner Matching Actions`, `admin/trip-form.tsx`, `package-form.tsx`, `Homepage Booking Search`, `Runtime Dependencies`, `admin/layout.tsx`, `getCurrentUser`, `confirm.ts`, `Field`, `Dev Dependencies`, `Offers Carousel and Motion`, `Saved Destinations`, `partners/page.tsx`, `profile/page.tsx`, `destinations.ts`, `Doodles and Partner Banner`, `Photo`, `Env Check and Instrumentation`, `group-trips.ts`, `partner-buttons.tsx`, `server.ts`, `Search Labels and Media`, `invoice/page.tsx`, `checkout-form.tsx`, `promos.ts`, `Button Component`, `Apple Icon`, `my-trips.tsx`, `(site)/destinations/page.tsx`?**
  _High betweenness centrality (0.278) - this node is a cross-community bridge._
- **What connects `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payment-actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13306451612903225 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Carousel and Review Form` to `payment-actions.ts`, `Content Pages`, `Monitoring and Cron`, `Chat Actions and Room`, `Holiday Listing and Compare`, `group-trips/actions.ts`, `format.ts`, `requests/page.tsx`, `profile/actions.ts`, `(site)/group-trips/page.tsx`, `Package Detail Page`, `UI Kit and Tokens`, `group-trips/[slug]/page.tsx`, `offer-form.tsx`, `(site)/page.tsx`, `admin/trip-form.tsx`, `package-form.tsx`, `Homepage Booking Search`, `Runtime Dependencies`, `admin/layout.tsx`, `getCurrentUser`, `Field`, `Dev Dependencies`, `Offers Carousel and Motion`, `Saved Destinations`, `partners/page.tsx`, `profile/page.tsx`, `Photo`, `partner-buttons.tsx`, `Search Labels and Media`, `invoice/page.tsx`, `checkout-form.tsx`, `partner-card.tsx`, `Button Component`, `my-trips.tsx`, `track-view.tsx`, `(site)/destinations/page.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `Content Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.09831649831649832 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `Carousel and Review Form` to `Content Pages`, `Chat Actions and Room`, `format.ts`, `requests/page.tsx`, `(site)/group-trips/page.tsx`, `Package Detail Page`, `UI Kit and Tokens`, `group-trips/[slug]/page.tsx`, `offer-form.tsx`, `(site)/page.tsx`, `admin/trip-form.tsx`, `package-form.tsx`, `Homepage Booking Search`, `admin/layout.tsx`, `getCurrentUser`, `Field`, `Offers Carousel and Motion`, `Saved Destinations`, `partners/page.tsx`, `Photo`, `partner-buttons.tsx`, `Search Labels and Media`, `checkout-form.tsx`, `partner-card.tsx`, `Button Component`, `my-trips.tsx`, `Skeleton`, `(site)/destinations/page.tsx`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `format.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0519910514541387 - nodes in this community are weakly interconnected._