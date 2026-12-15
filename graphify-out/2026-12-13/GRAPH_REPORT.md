# Graph Report - xoxo_travels  (2026-12-06)

## Corpus Check
- 309 files · ~99,035 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .woff2 4, .woff 4, (none) 1)

## Summary
- 1460 nodes · 4920 edges · 77 communities (63 shown, 14 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.85)
- Token cost: 157,611 input · 0 output

## Community Hubs (Navigation)
- File Storage and Uploads
- Checkout and Razorpay
- Content Pages
- Booking Views and Invoices
- Seed Data and Catalogue
- Monitoring and Cron
- Chat Actions and Room
- Admin Refunds and Ledger
- Holiday Listing and Compare
- Admin Catalogue Actions
- Admin Tables UI
- Partner Buttons and Chat Page
- Site Chrome and Auth Buttons
- Group Trips and Destinations
- Package Detail Page
- Security and Rate Limits
- UI Kit and Tokens
- Open Graph Images
- Coupons and Prisma Mappers
- Admin Destination Editing
- Carousel and Review Form
- Homepage Sections
- Partner Matching Actions
- Admin Package Editing
- Group Trip Detail Page
- Homepage Booking Search
- Runtime Dependencies
- Clerk Sign-in and Checkout Page
- Clerk Webhook and Waitlist CSV
- Account and Chat List
- Admin Form Components
- Dev Dependencies
- Admin Loading States
- Offers Carousel and Motion
- Database and Payment Webhook
- TypeScript Config
- Saved Destinations
- Realtime (Ably and SSE)
- Admin and Clerk Layouts
- Go-Live Guide
- NPM Scripts
- Admin Customers and Moderation
- Admin Group Trip Form
- Geo Distance Matching
- Doodles and Partner Banner
- Package Compare Store
- Env Check and Instrumentation
- Offers and Promos Data
- Admin Overview and Revenue
- Admin Reports
- Search Labels and Media
- Admin ID Verifications
- Prisma and Dotenv Config
- Destinations Listing
- Group Trip Waitlist
- Seasonal Offers and Coupons
- Button Component
- ESLint Config
- Next.js Agent Notes
- Apple Icon
- Filter Chips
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

## God Nodes (most connected - your core abstractions)
1. `next` - 143 edges
2. `cn()` - 129 edges
3. `Button()` - 105 edges
4. `formatINR()` - 87 edges
5. `react` - 75 edges
6. `Badge()` - 56 edges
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
- `onApply()` --calls--> `applyCoupon()`  [EXTRACTED]
  src/components/checkout/checkout-form.tsx → src/app/(site)/checkout/actions.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Production third-party services for go-live** — docs_go_live_supabase, docs_go_live_clerk, docs_go_live_razorpay, docs_go_live_resend, docs_go_live_cloudflare_r2, docs_go_live_ably, docs_go_live_upstash, docs_go_live_sentry [EXTRACTED 0.95]

## Communities (77 total, 14 thin omitted)

### Community 0 - "File Storage and Uploads"
Cohesion: 0.06
Nodes (68): GET(), TYPES, GET(), TYPES, PUT(), checkUpload(), confirmPhoto(), docTypes (+60 more)

### Community 1 - "Checkout and Razorpay"
Cohesion: 0.05
Nodes (62): POST(), AlreadySettled, bookingSchema, BookingState, CouponState, createBooking(), makeReference(), person (+54 more)

### Community 2 - "Content Pages"
Cohesion: 0.10
Nodes (40): AboutPage(), metadata, pillars, values, metadata, OffersPage(), till, CancellationPolicy() (+32 more)

### Community 3 - "Booking Views and Invoices"
Cohesion: 0.09
Nodes (36): ConfirmationPage(), Content(), dates(), metadata, Invoice(), InvoicePage(), metadata, money() (+28 more)

### Community 4 - "Seed Data and Catalogue"
Cohesion: 0.09
Nodes (32): all, DESTINATIONS, PACKAGES, REVIEWS, TRIPS, db, generateMetadata(), sitemap() (+24 more)

### Community 5 - "Monitoring and Cron"
Cohesion: 0.09
Nodes (29): authorized(), GET(), GlobalError(), metadata, RootLayout(), viewport, SiteError(), ErrorListener() (+21 more)

### Community 6 - "Chat Actions and Room"
Cohesion: 0.11
Nodes (29): server-only, access(), connectChat(), imagePrefix(), markRead(), requestChatImage(), sendMessage(), submitReview() (+21 more)

### Community 7 - "Admin Refunds and Ledger"
Cohesion: 0.14
Nodes (24): addNote(), append(), cancelBooking(), load(), Loaded, notify(), reference, refundOwedPayment() (+16 more)

### Community 8 - "Holiday Listing and Compare"
Cohesion: 0.11
Nodes (27): EditPackage(), metadata, ComparePage(), INCLUSIONS, metadata, Row(), Table(), Grid() (+19 more)

### Community 9 - "Admin Catalogue Actions"
Cohesion: 0.12
Nodes (27): zod, deleteDestination(), DestinationInput, refresh(), Result, saveDestination(), schema, day (+19 more)

### Community 10 - "Admin Tables UI"
Cohesion: 0.18
Nodes (21): AdminBookings(), AdminCustomers(), metadata, AdminDestinations(), metadata, AdminTrips(), metadata, AdminOffers() (+13 more)

### Community 11 - "Partner Buttons and Chat Page"
Cohesion: 0.16
Nodes (25): ChatPage(), metadata, Room(), Loading(), Loading(), Content(), metadata, missingLabel (+17 more)

### Community 12 - "Site Chrome and Auth Buttons"
Cohesion: 0.14
Nodes (22): SiteLayout(), AuthButtons(), readSignedIn(), subscribe(), useSignedIn(), Wordmark(), DesktopNavbar(), Footer() (+14 more)

### Community 13 - "Group Trips and Destinations"
Cohesion: 0.13
Nodes (25): DestinationPage(), generateStaticParams(), Grid(), GroupTripsPage(), metadata, monthChip(), Results(), STYLES (+17 more)

### Community 14 - "Package Detail Page"
Cohesion: 0.12
Nodes (22): Cross(), generateMetadata(), generateStaticParams(), inclusionLabel, PackagePage(), Section(), sections, Tick() (+14 more)

### Community 15 - "Security and Rate Limits"
Cohesion: 0.12
Nodes (23): nextConfig, cspMode, RateRule, rateRules, requireUpstashInProduction, g, hit(), ipFrom() (+15 more)

### Community 16 - "UI Kit and Tokens"
Cohesion: 0.15
Nodes (20): Loading(), metadata, Page(), VerifiedBadge(), Card(), CardBody(), CardMedia(), CardProps (+12 more)

### Community 17 - "Open Graph Images"
Cohesion: 0.13
Nodes (22): alt, contentType, Image(), size, alt, contentType, generateStaticParams(), Image() (+14 more)

### Community 18 - "Coupons and Prisma Mappers"
Cohesion: 0.12
Nodes (18): OFFERS, applyCoupon(), appliesTo(), BookingReader, checkCoupon(), CheckoutItem, CheckoutRef, CouponResult (+10 more)

### Community 19 - "Admin Destination Editing"
Cohesion: 0.18
Nodes (19): next, EditDestination(), metadata, metadata, NewDestination(), EditTrip(), iso(), metadata (+11 more)

### Community 20 - "Carousel and Review Form"
Cohesion: 0.17
Nodes (13): react, ReviewForm(), submit(), AutoScroller(), Tone, tones, ArrowButton(), Carousel() (+5 more)

### Community 21 - "Homepage Sections"
Cohesion: 0.20
Nodes (18): HomePage(), jsonLd, metadata, CustomerReviews(), fmt(), month, dShort, GroupTrips() (+10 more)

### Community 22 - "Partner Matching Actions"
Cohesion: 0.14
Nodes (22): blockUser(), declareTrip(), endTrip(), me(), readyUser(), reasons, reportUser(), respondRequest() (+14 more)

### Community 23 - "Admin Package Editing"
Cohesion: 0.13
Nodes (16): daySchema, deletePackage(), PackageInput, packageSchema, savePackage(), SaveResult, setPackageActive(), Day (+8 more)

### Community 24 - "Group Trip Detail Page"
Cohesion: 0.14
Nodes (18): generateStaticParams(), Cross(), generateMetadata(), generateStaticParams(), GroupTripPage(), Section(), sections, Tick() (+10 more)

### Community 25 - "Homepage Booking Search"
Cohesion: 0.17
Nodes (16): ArtPicture(), BookingSearch(), onTabKey(), pick(), submit(), DesktopHero(), CompassDoodle(), SunDoodle() (+8 more)

### Community 26 - "Runtime Dependencies"
Cohesion: 0.09
Nodes (23): dependencies, aws4fetch@1.0.20, @clerk/nextjs@^7.10.0, clsx@^2.1.1, lucide-react@^1.87.0, next@16.4.6, pg@^8.23.1, @prisma/adapter-pg@^7.10.1 (+15 more)

### Community 27 - "Clerk Sign-in and Checkout Page"
Cohesion: 0.19
Nodes (15): @clerk/nextjs, CheckoutContent(), CheckoutPage(), CheckoutSkeleton(), metadata, metadata, SignInPage(), metadata (+7 more)

### Community 28 - "Clerk Webhook and Waitlist CSV"
Cohesion: 0.19
Nodes (17): cell(), GET(), deletedUserSchema, envelopeSchema, POST(), userDataSchema, BookingsPage(), dates() (+9 more)

### Community 29 - "Account and Chat List"
Cohesion: 0.17
Nodes (17): ChatListPage(), List(), metadata, AccountPage(), Card(), Dashboard(), DashboardSkeleton(), dates() (+9 more)

### Community 30 - "Admin Form Components"
Cohesion: 0.22
Nodes (13): DestinationForm(), SaveMessage(), Section(), slugify(), Toggle(), num(), OfferForm(), SCOPES (+5 more)

### Community 31 - "Dev Dependencies"
Cohesion: 0.13
Nodes (20): devDependencies, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@^4.23.15, @types/node@^20, @types/pg@^8.23.1, @types/react@^19, @types/react-dom@^19 (+12 more)

### Community 33 - "Offers Carousel and Motion"
Cohesion: 0.20
Nodes (16): motion@^15.0.1, motion, PalmDoodle(), StampRing(), Starburst(), ArrowButton(), Campaign, Cta() (+8 more)

### Community 34 - "Database and Payment Webhook"
Cohesion: 0.20
Nodes (9): metadata, STATUSES, eventSchema, paymentEntity, extraServices, connectionErrorCodes, db, g (+1 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "Saved Destinations"
Cohesion: 0.23
Nodes (12): lucide-react, metadata, SavedPage(), DestinationGrid(), PICKS, SaveButton(), SavedList(), EMPTY (+4 more)

### Community 37 - "Realtime (Ably and SSE)"
Cohesion: 0.22
Nodes (15): GET(), ablyKey(), connectUrl(), g, localBus, publish(), real(), RealtimeEvent (+7 more)

### Community 38 - "Admin and Clerk Layouts"
Cohesion: 0.20
Nodes (12): AdminLayout(), Gate(), metadata, ClerkLayout(), AdminNav(), AdminUser(), links, appearance (+4 more)

### Community 39 - "Go-Live Guide"
Cohesion: 0.15
Nodes (16): Ably live chat, Clerk production auth, Cloudflare R2 file storage, Going live: XOXO Travels on Vercel, /api/health endpoint, src/config/invoice.ts (GST details), /api/cron/maintenance nightly job, Post-first-deploy checklist (+8 more)

### Community 40 - "NPM Scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:env, db:deploy, db:generate, db:migrate, db:push, db:seed (+8 more)

### Community 41 - "Admin Customers and Moderation"
Cohesion: 0.23
Nodes (10): setDiscoverableAdmin(), AdminCustomer(), metadata, AdminReviews(), metadata, ReviewModeration(), useRun(), VisibilityButton() (+2 more)

### Community 42 - "Admin Group Trip Form"
Cohesion: 0.18
Nodes (12): saveTrip(), TripInput, cap(), CheckGroup(), Day, DaysEditor(), lines(), MEAL_OPTIONS (+4 more)

### Community 43 - "Geo Distance Matching"
Cohesion: 0.23
Nodes (13): boundingBox(), haversineKm(), rad(), roughDistance(), blockedIds(), completeProfile, findMatches(), iso() (+5 more)

### Community 44 - "Doodles and Partner Banner"
Cohesion: 0.20
Nodes (12): BURST, HandArrow(), P, Squiggle(), stroke, AVATAR_TONES, Avatars(), TravelPartnerBanner() (+4 more)

### Community 45 - "Package Compare Store"
Cohesion: 0.21
Nodes (9): COMPARE_MAX, EMPTY, listeners, read(), slugs, subscribe(), onStorage(), useCompare() (+1 more)

### Community 46 - "Env Check and Instrumentation"
Cohesion: 0.23
Nodes (10): problems, onRequestError(), register(), checkProductionEnv(), need(), v(), EnvProblem, formatProblems() (+2 more)

### Community 47 - "Offers and Promos Data"
Cohesion: 0.21
Nodes (10): getActiveOffers(), getPromoSlides(), offPct(), PromoSlide, scopeHref, scopeImage, dLong, dShort (+2 more)

### Community 48 - "Admin Overview and Revenue"
Cohesion: 0.24
Nodes (8): AdminOverview(), metadata, PAID, Day, RevenueChart(), short(), BookingStatus(), map

### Community 49 - "Admin Reports"
Cohesion: 0.27
Nodes (7): resolveReport(), AdminReports(), metadata, reasonLabel(), who, ReportButtons(), go()

### Community 50 - "Search Labels and Media"
Cohesion: 0.20
Nodes (9): CITIES, Labels, LABELS, Quote, TabId, TABS, allowedImageHosts, heroImages (+1 more)

### Community 51 - "Admin ID Verifications"
Cohesion: 0.33
Nodes (7): reviewVerification(), AdminVerifications(), docLabel(), metadata, ReviewButtons(), send(), ageOn()

### Community 52 - "Prisma and Dotenv Config"
Cohesion: 0.29
Nodes (6): dotenv@^17.4.2, prisma@^7.10.1, dotenv, prisma, create(), isValidPostgresUrl()

### Community 53 - "Destinations Listing"
Cohesion: 0.39
Nodes (6): DestinationsPage(), GridSkeleton(), metadata, Results(), Search, DestinationCard()

### Community 54 - "Group Trip Waitlist"
Cohesion: 0.39
Nodes (6): joinWaitlist(), schema, WaitlistState, initial, getGroupTripBySlug(), clientIp()

### Community 55 - "Seasonal Offers and Coupons"
Cohesion: 0.36
Nodes (5): CouponCode(), Sparkle(), dLong, SeasonalOffers(), TONES

### Community 56 - "Button Component"
Cohesion: 0.25
Nodes (7): ButtonProps, CommonProps, LinkProps, Size, sizes, Variant, variants

### Community 57 - "ESLint Config"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 58 - "Next.js Agent Notes"
Cohesion: 0.50
Nodes (4): Next.js Agent Rules (breaking changes, read node_modules docs), next/font (Geist), Next.js (create-next-app project), Vercel deployment

### Community 60 - "Filter Chips"
Cohesion: 0.67
Nodes (3): Chip, hrefFor(), ResultsBar()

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

## Knowledge Gaps
- **27 isolated node(s):** `Next.js Agent Rules (breaking changes, read node_modules docs)`, `graphify knowledge graph rules`, `Vercel deployment`, `next/font (Geist)`, `Resend email` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 419 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Admin Destination Editing` to `File Storage and Uploads`, `Checkout and Razorpay`, `Content Pages`, `Booking Views and Invoices`, `Seed Data and Catalogue`, `Monitoring and Cron`, `Chat Actions and Room`, `Admin Refunds and Ledger`, `Holiday Listing and Compare`, `Admin Catalogue Actions`, `Admin Tables UI`, `Partner Buttons and Chat Page`, `Site Chrome and Auth Buttons`, `Group Trips and Destinations`, `Package Detail Page`, `Security and Rate Limits`, `UI Kit and Tokens`, `Open Graph Images`, `Coupons and Prisma Mappers`, `Carousel and Review Form`, `Homepage Sections`, `Partner Matching Actions`, `Admin Package Editing`, `Group Trip Detail Page`, `Homepage Booking Search`, `Runtime Dependencies`, `Clerk Sign-in and Checkout Page`, `Clerk Webhook and Waitlist CSV`, `Account and Chat List`, `Admin Form Components`, `Dev Dependencies`, `Offers Carousel and Motion`, `Database and Payment Webhook`, `Saved Destinations`, `Admin and Clerk Layouts`, `Admin Customers and Moderation`, `Admin Group Trip Form`, `Doodles and Partner Banner`, `Package Compare Store`, `Env Check and Instrumentation`, `Offers and Promos Data`, `Admin Overview and Revenue`, `Admin Reports`, `Search Labels and Media`, `Admin ID Verifications`, `Destinations Listing`, `Seasonal Offers and Coupons`, `Button Component`, `Apple Icon`, `Filter Chips`?**
  _High betweenness centrality (0.291) - this node is a cross-community bridge._
- **What connects `Next.js Agent Rules (breaking changes, read node_modules docs)`, `graphify knowledge graph rules`, `Vercel deployment` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `File Storage and Uploads` be split into smaller, more focused modules?**
  _Cohesion score 0.06302521008403361 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `Carousel and Review Form` to `File Storage and Uploads`, `Checkout and Razorpay`, `Content Pages`, `Chat Actions and Room`, `Holiday Listing and Compare`, `Admin Tables UI`, `Partner Buttons and Chat Page`, `Site Chrome and Auth Buttons`, `Group Trips and Destinations`, `Package Detail Page`, `UI Kit and Tokens`, `Homepage Sections`, `Partner Matching Actions`, `Admin Package Editing`, `Group Trip Detail Page`, `Homepage Booking Search`, `Account and Chat List`, `Admin Form Components`, `Offers Carousel and Motion`, `Saved Destinations`, `Admin and Clerk Layouts`, `Admin Customers and Moderation`, `Admin Group Trip Form`, `Doodles and Partner Banner`, `Package Compare Store`, `Search Labels and Media`, `Destinations Listing`, `Seasonal Offers and Coupons`, `Button Component`, `Filter Chips`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `Checkout and Razorpay` be split into smaller, more focused modules?**
  _Cohesion score 0.05441400304414003 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Carousel and Review Form` to `File Storage and Uploads`, `Checkout and Razorpay`, `Content Pages`, `Booking Views and Invoices`, `Monitoring and Cron`, `Chat Actions and Room`, `Admin Refunds and Ledger`, `Holiday Listing and Compare`, `Admin Tables UI`, `Partner Buttons and Chat Page`, `Site Chrome and Auth Buttons`, `Group Trips and Destinations`, `Package Detail Page`, `UI Kit and Tokens`, `Homepage Sections`, `Partner Matching Actions`, `Admin Package Editing`, `Group Trip Detail Page`, `Runtime Dependencies`, `Clerk Sign-in and Checkout Page`, `Clerk Webhook and Waitlist CSV`, `Account and Chat List`, `Admin Form Components`, `Dev Dependencies`, `Offers Carousel and Motion`, `Saved Destinations`, `Admin and Clerk Layouts`, `Admin Customers and Moderation`, `Admin Group Trip Form`, `Package Compare Store`, `Admin Reports`, `Search Labels and Media`, `Admin ID Verifications`, `Destinations Listing`, `Group Trip Waitlist`, `Seasonal Offers and Coupons`, `Button Component`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `Content Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.09545454545454546 - nodes in this community are weakly interconnected._