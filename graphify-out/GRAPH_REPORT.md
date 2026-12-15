# Graph Report - xoxo_travels  (2026-12-13)

## Corpus Check
- 306 files · ~104,616 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .woff2 4, .woff 4, (none) 1)

## Summary
- 1520 nodes · 5102 edges · 80 communities (66 shown, 14 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 157,611 input · 0 output

## Graph Freshness
- Built from commit: `dc72b053`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- File Storage and Uploads
- payment-actions.ts
- Content Pages
- account/bookings/page.tsx
- package-details.ts
- Monitoring and Cron
- Chat Actions and Room
- Admin Refunds and Ledger
- Holiday Listing and Compare
- next
- format.ts
- requests/page.tsx
- Site Chrome and Auth Buttons
- (site)/group-trips/page.tsx
- Package Detail Page
- Security and Rate Limits
- UI Kit and Tokens
- Open Graph Images
- Coupons and Prisma Mappers
- offer-form.tsx
- Carousel and Review Form
- motion.tsx
- Partner Matching Actions
- package-form.tsx
- Group Trip Detail Page
- Homepage Booking Search
- Runtime Dependencies
- checkout/actions.ts
- Clerk Webhook and Waitlist CSV
- Account and Chat List
- Field
- Dev Dependencies
- Admin Loading States
- Offers Carousel and Motion
- confirm.ts
- TypeScript Config
- Saved Destinations
- Realtime (Ably and SSE)
- partners/page.tsx
- Go-Live Guide
- NPM Scripts
- Button
- withDatabaseFallback
- Geo Distance Matching
- Doodles and Partner Banner
- Package Compare Store
- Env Check and Instrumentation
- group-trips.ts
- revenue-chart.tsx
- server.ts
- Search Labels and Media
- invoice/page.tsx
- Prisma and Dotenv Config
- checkout-form.tsx
- partner-card.tsx
- Seasonal Offers and Coupons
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
- group-trips/booking-box.tsx
- track-view.tsx
- RazorpayInstance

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
- `submit()` --calls--> `submitReview()`  [EXTRACTED]
  src/components/bookings/review-form.tsx → src/app/(site)/(clerk)/account/bookings/actions.ts
- `submit()` --calls--> `saveProfile()`  [EXTRACTED]
  src/components/profile/profile-form.tsx → src/app/(site)/(clerk)/account/profile/actions.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Production third-party services for go-live** — docs_go_live_supabase, docs_go_live_clerk, docs_go_live_razorpay, docs_go_live_resend, docs_go_live_cloudflare_r2, docs_go_live_ably, docs_go_live_upstash, docs_go_live_sentry [EXTRACTED 0.95]

## Communities (80 total, 14 thin omitted)

### Community 0 - "File Storage and Uploads"
Cohesion: 0.07
Nodes (65): GET(), TYPES, GET(), TYPES, PUT(), checkUpload(), confirmPhoto(), docTypes (+57 more)

### Community 1 - "payment-actions.ts"
Cohesion: 0.13
Nodes (33): eventSchema, paymentEntity, POST(), mockPayment(), orderIdSchema, outcome(), ownedOrder(), PaymentOutcome (+25 more)

### Community 2 - "Content Pages"
Cohesion: 0.09
Nodes (42): AboutPage(), metadata, pillars, values, metadata, OffersPage(), till, jsonLd (+34 more)

### Community 3 - "account/bookings/page.tsx"
Cohesion: 0.13
Nodes (26): ConfirmationPage(), Content(), dates(), metadata, BookingsPage(), dates(), List(), metadata (+18 more)

### Community 4 - "package-details.ts"
Cohesion: 0.17
Nodes (16): REVIEWS, CustomerReviews(), fmt(), month, toReview(), buildDetail(), generated(), STAY_CATEGORY (+8 more)

### Community 5 - "Monitoring and Cron"
Cohesion: 0.15
Nodes (14): GlobalError(), metadata, RootLayout(), viewport, SiteError(), ErrorListener(), bricolage, bricolageRupee (+6 more)

### Community 6 - "Chat Actions and Room"
Cohesion: 0.14
Nodes (23): access(), connectChat(), imagePrefix(), markRead(), requestChatImage(), sendMessage(), ChatRoom(), onPhoto() (+15 more)

### Community 7 - "Admin Refunds and Ledger"
Cohesion: 0.19
Nodes (15): addNote(), append(), cancelBooking(), load(), Loaded, notify(), reference, refundOwedPayment() (+7 more)

### Community 8 - "Holiday Listing and Compare"
Cohesion: 0.14
Nodes (21): Grid(), HolidaysPage(), metadata, REGIONS, Results(), THEMES, HolidayPackages(), INCL (+13 more)

### Community 9 - "next"
Cohesion: 0.10
Nodes (29): next, deleteDestination(), refresh(), Result, saveDestination(), schema, metadata, day (+21 more)

### Community 10 - "format.ts"
Cohesion: 0.09
Nodes (55): AdminBookings(), metadata, STATUSES, AdminBooking(), metadata, Row(), AdminCustomer(), metadata (+47 more)

### Community 11 - "requests/page.tsx"
Cohesion: 0.17
Nodes (18): ChatPage(), metadata, Room(), ChatListPage(), List(), metadata, Lists(), metadata (+10 more)

### Community 12 - "Site Chrome and Auth Buttons"
Cohesion: 0.15
Nodes (19): SiteLayout(), Wordmark(), DesktopNavbar(), active(), under(), Footer(), social, MobileBottomNav() (+11 more)

### Community 13 - "(site)/group-trips/page.tsx"
Cohesion: 0.18
Nodes (14): Grid(), GroupTripsPage(), metadata, monthChip(), Results(), STYLES, GroupTripCard(), Chip (+6 more)

### Community 14 - "Package Detail Page"
Cohesion: 0.14
Nodes (26): ComparePage(), INCLUSIONS, metadata, Row(), Table(), Image(), Cross(), generateMetadata() (+18 more)

### Community 15 - "Security and Rate Limits"
Cohesion: 0.10
Nodes (29): nextConfig, joinWaitlist(), schema, WaitlistState, cspMode, RateRule, rateRules, requireUpstashInProduction (+21 more)

### Community 16 - "UI Kit and Tokens"
Cohesion: 0.15
Nodes (19): Loading(), metadata, Page(), Card(), CardBody(), CardMedia(), CardProps, Counter() (+11 more)

### Community 17 - "Open Graph Images"
Cohesion: 0.16
Nodes (17): alt, contentType, Image(), size, Image(), alt, contentType, Image() (+9 more)

### Community 18 - "Coupons and Prisma Mappers"
Cohesion: 0.09
Nodes (23): all, DESTINATIONS, OFFERS, PACKAGES, TRIPS, db, appliesTo(), BookingReader (+15 more)

### Community 19 - "offer-form.tsx"
Cohesion: 0.17
Nodes (11): OfferInput, EditOffer(), iso(), metadata, metadata, NewOffer(), num(), OfferForm() (+3 more)

### Community 20 - "Carousel and Review Form"
Cohesion: 0.11
Nodes (21): react, DestinationsPage(), GridSkeleton(), metadata, Results(), Search, DestinationCard(), Gallery() (+13 more)

### Community 21 - "motion.tsx"
Cohesion: 0.26
Nodes (8): items, ServiceHighlights(), TravelStories(), InView(), CommunityPhoto, getCommunityPhotos(), PartnerPreview, partnerPreviews

### Community 22 - "Partner Matching Actions"
Cohesion: 0.14
Nodes (29): blockUser(), checkTrip(), declareTrip(), me(), readyUser(), reasons, reportUser(), respondRequest() (+21 more)

### Community 23 - "package-form.tsx"
Cohesion: 0.06
Nodes (43): DestinationInput, metadata, NewDestination(), deleteTrip(), saveTrip(), TripInput, daySchema, deletePackage() (+35 more)

### Community 24 - "Group Trip Detail Page"
Cohesion: 0.15
Nodes (17): generateStaticParams(), Cross(), generateMetadata(), generateStaticParams(), GroupTripPage(), Section(), sections, Tick() (+9 more)

### Community 25 - "Homepage Booking Search"
Cohesion: 0.17
Nodes (16): ArtPicture(), BookingSearch(), onTabKey(), pick(), submit(), DesktopHero(), CompassDoodle(), SunDoodle() (+8 more)

### Community 26 - "Runtime Dependencies"
Cohesion: 0.09
Nodes (22): dependencies, aws4fetch@1.0.20, clsx@^2.1.1, lucide-react@^1.87.0, next@16.4.6, pg@^8.23.1, @prisma/adapter-pg@^7.10.1, @prisma/client@^7.10.1 (+14 more)

### Community 27 - "checkout/actions.ts"
Cohesion: 0.06
Nodes (47): @clerk/nextjs@^7.10.0, @clerk/nextjs, AdminLayout(), Gate(), metadata, AlreadySettled, applyCoupon(), bookingSchema (+39 more)

### Community 28 - "Clerk Webhook and Waitlist CSV"
Cohesion: 0.19
Nodes (16): zod, cell(), GET(), deletedUserSchema, envelopeSchema, POST(), userDataSchema, submitReview() (+8 more)

### Community 29 - "Account and Chat List"
Cohesion: 0.25
Nodes (12): AccountPage(), Card(), Dashboard(), DashboardSkeleton(), dates(), Icon(), icons, metadata (+4 more)

### Community 30 - "Field"
Cohesion: 0.21
Nodes (10): initial, WaitlistForm(), TripForm(), Chips(), ProfileForm(), submit(), Values, Field() (+2 more)

### Community 31 - "Dev Dependencies"
Cohesion: 0.13
Nodes (20): devDependencies, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@^4.23.15, @types/node@^20, @types/pg@^8.23.1, @types/react@^19, @types/react-dom@^19 (+12 more)

### Community 32 - "Admin Loading States"
Cohesion: 0.09
Nodes (4): AdminLoading(), Loading(), Loading(), Skeleton()

### Community 33 - "Offers Carousel and Motion"
Cohesion: 0.27
Nodes (12): PalmDoodle(), StampRing(), Starburst(), ArrowButton(), Cta(), DesktopBanner(), DesktopCarousel(), fromLine() (+4 more)

### Community 34 - "confirm.ts"
Cohesion: 0.22
Nodes (11): server-only, bookingConfirmedEmail(), dates(), esc(), sendBookingConfirmation(), Email, real(), sendEmail() (+3 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "Saved Destinations"
Cohesion: 0.16
Nodes (17): lucide-react, HomePage(), metadata, SavedPage(), DestinationGrid(), PICKS, dShort, GroupTrips() (+9 more)

### Community 37 - "Realtime (Ably and SSE)"
Cohesion: 0.22
Nodes (15): GET(), ablyKey(), connectUrl(), g, localBus, publish(), real(), RealtimeEvent (+7 more)

### Community 38 - "partners/page.tsx"
Cohesion: 0.15
Nodes (23): Content(), date(), Empty(), Matches(), MatchesHeading(), MatchesSkeleton(), metadata, Notice() (+15 more)

### Community 39 - "Go-Live Guide"
Cohesion: 0.15
Nodes (16): Ably live chat, Clerk production auth, Cloudflare R2 file storage, Going live: XOXO Travels on Vercel, /api/health endpoint, src/config/invoice.ts (GST details), /api/cron/maintenance nightly job, Post-first-deploy checklist (+8 more)

### Community 40 - "NPM Scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:env, db:deploy, db:generate, db:migrate, db:push, db:seed (+8 more)

### Community 41 - "Button"
Cohesion: 0.18
Nodes (14): setDiscoverableAdmin(), EditTrip(), iso(), metadata, resolveReport(), moderateReview(), NotFound(), ReviewModeration() (+6 more)

### Community 42 - "withDatabaseFallback"
Cohesion: 0.19
Nodes (17): alt, contentType, generateStaticParams(), size, DestinationPage(), generateMetadata(), generateStaticParams(), DESTINATIONS (+9 more)

### Community 43 - "Geo Distance Matching"
Cohesion: 0.15
Nodes (19): boundingBox(), haversineKm(), rad(), roughDistance(), closestPerTraveller(), Point, sharedDays(), Span (+11 more)

### Community 44 - "Doodles and Partner Banner"
Cohesion: 0.29
Nodes (9): BURST, HandArrow(), P, Squiggle(), stroke, AVATAR_TONES, Avatars(), TravelPartnerBanner() (+1 more)

### Community 45 - "Package Compare Store"
Cohesion: 0.21
Nodes (9): COMPARE_MAX, EMPTY, listeners, read(), slugs, subscribe(), onStorage(), useCompare() (+1 more)

### Community 46 - "Env Check and Instrumentation"
Cohesion: 0.23
Nodes (10): problems, onRequestError(), register(), checkProductionEnv(), need(), v(), EnvProblem, formatProblems() (+2 more)

### Community 47 - "group-trips.ts"
Cohesion: 0.18
Nodes (16): byDate(), fetchUpcoming(), getUpcomingGroupTrips(), GroupTripFilters, searchGroupTrips(), STYLE_DAYS, STYLE_INCLUDES, today() (+8 more)

### Community 48 - "revenue-chart.tsx"
Cohesion: 0.67
Nodes (3): Day, RevenueChart(), short()

### Community 49 - "server.ts"
Cohesion: 0.21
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
Cohesion: 0.21
Nodes (12): CheckoutForm(), onSubmit(), CheckoutFormItem, CheckoutHeader(), CheckoutSteps(), Coupon, Icon, Person (+4 more)

### Community 54 - "partner-card.tsx"
Cohesion: 0.26
Nodes (11): Block(), cap(), Chips(), dLong, dShort, PartnerCard(), Photo(), ProfileBody() (+3 more)

### Community 55 - "Seasonal Offers and Coupons"
Cohesion: 0.33
Nodes (6): CouponCode(), Sparkle(), dLong, SeasonalOffers(), TONES, getActiveOffers()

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
Cohesion: 0.27
Nodes (10): endTrip(), dLong, dShort, EndTrip(), MyTrips(), status(), Collapsible(), ConfirmButton() (+2 more)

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

### Community 77 - "group-trips/booking-box.tsx"
Cohesion: 0.36
Nodes (5): GroupBookingBox(), Props, BookingBox(), useMinDate(), priceFor()

### Community 78 - "track-view.tsx"
Cohesion: 0.53
Nodes (4): TrackView(), readViewed(), recordViewed(), Viewed

## Knowledge Gaps
- **27 isolated node(s):** `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job`, `src/config/security.ts (rate limit enforcement)`, `src/config/site.ts (contact details)` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 428 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `File Storage and Uploads`, `payment-actions.ts`, `Content Pages`, `account/bookings/page.tsx`, `package-details.ts`, `Monitoring and Cron`, `Admin Refunds and Ledger`, `Holiday Listing and Compare`, `format.ts`, `requests/page.tsx`, `Site Chrome and Auth Buttons`, `(site)/group-trips/page.tsx`, `Package Detail Page`, `Security and Rate Limits`, `UI Kit and Tokens`, `Open Graph Images`, `Coupons and Prisma Mappers`, `offer-form.tsx`, `Carousel and Review Form`, `motion.tsx`, `Partner Matching Actions`, `package-form.tsx`, `Group Trip Detail Page`, `Homepage Booking Search`, `Runtime Dependencies`, `checkout/actions.ts`, `Clerk Webhook and Waitlist CSV`, `Account and Chat List`, `Field`, `Dev Dependencies`, `Offers Carousel and Motion`, `confirm.ts`, `Saved Destinations`, `partners/page.tsx`, `Button`, `withDatabaseFallback`, `Doodles and Partner Banner`, `Package Compare Store`, `Env Check and Instrumentation`, `group-trips.ts`, `server.ts`, `Search Labels and Media`, `invoice/page.tsx`, `checkout-form.tsx`, `Seasonal Offers and Coupons`, `Button Component`, `Apple Icon`, `my-trips.tsx`, `group-trips/booking-box.tsx`?**
  _High betweenness centrality (0.273) - this node is a cross-community bridge._
- **What connects `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `File Storage and Uploads` be split into smaller, more focused modules?**
  _Cohesion score 0.0694579681921454 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Carousel and Review Form` to `File Storage and Uploads`, `payment-actions.ts`, `Content Pages`, `account/bookings/page.tsx`, `Monitoring and Cron`, `Chat Actions and Room`, `Holiday Listing and Compare`, `next`, `format.ts`, `requests/page.tsx`, `Site Chrome and Auth Buttons`, `(site)/group-trips/page.tsx`, `Package Detail Page`, `UI Kit and Tokens`, `offer-form.tsx`, `motion.tsx`, `Partner Matching Actions`, `package-form.tsx`, `Runtime Dependencies`, `checkout/actions.ts`, `Clerk Webhook and Waitlist CSV`, `Account and Chat List`, `Field`, `Dev Dependencies`, `Offers Carousel and Motion`, `Saved Destinations`, `partners/page.tsx`, `Button`, `Package Compare Store`, `Search Labels and Media`, `invoice/page.tsx`, `checkout-form.tsx`, `partner-card.tsx`, `Seasonal Offers and Coupons`, `Button Component`, `my-trips.tsx`, `group-trips/booking-box.tsx`, `track-view.tsx`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `payment-actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13213213213213212 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `Carousel and Review Form` to `Content Pages`, `account/bookings/page.tsx`, `Chat Actions and Room`, `Holiday Listing and Compare`, `format.ts`, `requests/page.tsx`, `Site Chrome and Auth Buttons`, `(site)/group-trips/page.tsx`, `Package Detail Page`, `UI Kit and Tokens`, `Partner Matching Actions`, `package-form.tsx`, `Homepage Booking Search`, `checkout/actions.ts`, `Account and Chat List`, `Field`, `Admin Loading States`, `Offers Carousel and Motion`, `Saved Destinations`, `partners/page.tsx`, `Button`, `Doodles and Partner Banner`, `Package Compare Store`, `Search Labels and Media`, `checkout-form.tsx`, `partner-card.tsx`, `Seasonal Offers and Coupons`, `Button Component`, `my-trips.tsx`, `group-trips/booking-box.tsx`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `Content Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.09195402298850575 - nodes in this community are weakly interconnected._