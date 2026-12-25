# Graph Report - xoxo_travels  (2026-12-25)

## Corpus Check
- 327 files · ~112,772 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .woff2 4, .woff 4, (none) 1)

## Summary
- 1579 nodes · 5379 edges · 84 communities (69 shown, 15 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 157,611 input · 0 output

## Graph Freshness
- Built from commit: `f650631d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- partners/page.tsx
- rate-limit.ts
- (site)/offers/page.tsx
- bookings.ts
- realtime/index.ts
- app/layout.tsx
- chat/actions.ts
- formatINR
- types.ts
- doodles.tsx
- db.ts
- db.ts
- storage/index.ts
- Badge
- holidays/[slug]/page.tsx
- next
- UI Kit and Tokens
- group-trips/[slug]/page.tsx
- checkout-form.tsx
- (site)/group-trips/page.tsx
- cn
- (site)/page.tsx
- partners/actions.ts
- admin/trip-form.tsx
- Button
- Homepage Booking Search
- Runtime Dependencies
- partner-buttons.tsx
- getCurrentUser
- group-trips.ts
- clerk/route.ts
- Dev Dependencies
- Offers Carousel and Motion
- account/bookings/page.tsx
- TypeScript Config
- Saved Destinations
- payment-actions.ts
- mobile-navbar.tsx
- Go-Live Guide
- NPM Scripts
- razorpay.ts
- holidays/page.tsx
- Geo Distance Matching
- promos.ts
- config.ts
- Field
- apple-icon.tsx
- seed-data.ts
- checkout-form.tsx
- package-form.tsx
- invoice/page.tsx
- reportError
- offer-form.tsx
- Skeleton
- destinations.ts
- Button Component
- PackageForm
- Next.js Agent Notes
- reports/page.tsx
- splitPayments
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
- group-trips/[id]/page.tsx
- verifications/actions.ts
- env-check.ts
- admin/layout.tsx
- TabsContext
- compare-store.ts
- account/page.tsx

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
- `onApply()` --calls--> `applyCoupon()`  [EXTRACTED]
  src/components/checkout/checkout-form.tsx → src/app/(site)/checkout/actions.ts
- `runMock()` --calls--> `mockPayment()`  [EXTRACTED]
  src/components/checkout/use-payment.ts → src/app/(site)/checkout/payment-actions.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Production third-party services for go-live** — docs_go_live_supabase, docs_go_live_clerk, docs_go_live_razorpay, docs_go_live_resend, docs_go_live_cloudflare_r2, docs_go_live_ably, docs_go_live_upstash, docs_go_live_sentry [EXTRACTED 0.95]

## Communities (84 total, 15 thin omitted)

### Community 0 - "partners/page.tsx"
Cohesion: 0.10
Nodes (35): endTrip(), Content(), date(), Empty(), Matches(), MatchesHeading(), MatchesSkeleton(), metadata (+27 more)

### Community 1 - "rate-limit.ts"
Cohesion: 0.12
Nodes (25): nextConfig, cspMode, RateRule, rateRules, requireUpstashInProduction, clientIp(), g, hit() (+17 more)

### Community 2 - "(site)/offers/page.tsx"
Cohesion: 0.09
Nodes (40): AboutPage(), metadata, pillars, values, metadata, OffersPage(), till, CancellationPolicy() (+32 more)

### Community 3 - "bookings.ts"
Cohesion: 0.27
Nodes (9): authorized(), GET(), BookingView, bookingConfirmedEmail(), dates(), esc(), sendBookingConfirmation(), dayStart() (+1 more)

### Community 4 - "realtime/index.ts"
Cohesion: 0.22
Nodes (15): GET(), ablyKey(), connectUrl(), g, localBus, publish(), real(), RealtimeEvent (+7 more)

### Community 5 - "app/layout.tsx"
Cohesion: 0.15
Nodes (14): GlobalError(), metadata, RootLayout(), viewport, SiteError(), ErrorListener(), bricolage, bricolageRupee (+6 more)

### Community 6 - "chat/actions.ts"
Cohesion: 0.14
Nodes (28): access(), connectChat(), imagePrefix(), markRead(), requestChatImage(), sendMessage(), ChatPage(), metadata (+20 more)

### Community 7 - "formatINR"
Cohesion: 0.17
Nodes (22): cancelBooking(), completeRefund(), load(), Loaded, notify(), reference, refundOwedPayment(), Result (+14 more)

### Community 8 - "types.ts"
Cohesion: 0.10
Nodes (30): EditPackage(), metadata, CustomerReviews(), fmt(), month, Campaign, DEFS, toPackage() (+22 more)

### Community 9 - "doodles.tsx"
Cohesion: 0.31
Nodes (7): AVATAR_TONES, Avatars(), TravelPartnerBanner(), Pressable(), CommunityPhoto, PartnerPreview, partnerPreviews

### Community 10 - "db.ts"
Cohesion: 0.10
Nodes (22): metadata, STATUSES, metadata, EditDestination(), metadata, metadata, EditOffer(), iso() (+14 more)

### Community 11 - "db.ts"
Cohesion: 0.18
Nodes (19): zod, deleteDestination(), refresh(), Result, saveDestination(), schema, day, deleteTrip() (+11 more)

### Community 12 - "storage/index.ts"
Cohesion: 0.08
Nodes (55): GET(), TYPES, GET(), TYPES, PUT(), checkUpload(), confirmPhoto(), docTypes (+47 more)

### Community 13 - "Badge"
Cohesion: 0.20
Nodes (24): AdminBookings(), AdminCustomer(), AdminCustomers(), NewDestination(), AdminDestinations(), metadata, AdminTrips(), NewOffer() (+16 more)

### Community 14 - "holidays/[slug]/page.tsx"
Cohesion: 0.11
Nodes (23): Cross(), generateMetadata(), inclusionLabel, PackagePage(), Section(), sections, Tick(), BookingBox() (+15 more)

### Community 15 - "next"
Cohesion: 0.19
Nodes (12): next, removePhotoAdmin(), setDiscoverableAdmin(), metadata, metadata, metadata, moderateReview(), metadata (+4 more)

### Community 16 - "UI Kit and Tokens"
Cohesion: 0.16
Nodes (19): metadata, Page(), Tone, tones, VerifiedBadge(), Card(), CardBody(), CardMedia() (+11 more)

### Community 17 - "group-trips/[slug]/page.tsx"
Cohesion: 0.14
Nodes (21): alt, contentType, Image(), size, alt, contentType, generateStaticParams(), Image() (+13 more)

### Community 18 - "checkout-form.tsx"
Cohesion: 0.10
Nodes (29): AlreadySettled, applyCoupon(), bookingSchema, BookingState, CouponState, createBooking(), makeReference(), person (+21 more)

### Community 19 - "(site)/group-trips/page.tsx"
Cohesion: 0.20
Nodes (14): Grid(), GroupTripsPage(), metadata, monthChip(), Results(), STYLES, Chip, FilterChips() (+6 more)

### Community 20 - "cn"
Cohesion: 0.22
Nodes (9): AutoScroller(), ArrowButton(), Carousel(), CopyCode(), Reveal(), Section(), SectionHeader(), cn() (+1 more)

### Community 21 - "(site)/page.tsx"
Cohesion: 0.17
Nodes (19): HomePage(), jsonLd, metadata, CouponCode(), dShort, GroupTrips(), HolidayPackages(), INCL (+11 more)

### Community 22 - "partners/actions.ts"
Cohesion: 0.19
Nodes (22): blockUser(), checkTrip(), declareTrip(), me(), readyUser(), reasons, reportUser(), respondRequest() (+14 more)

### Community 23 - "admin/trip-form.tsx"
Cohesion: 0.14
Nodes (17): DestinationInput, TripInput, DestinationForm(), remove(), submit(), cap(), CheckGroup(), Day (+9 more)

### Community 24 - "Button"
Cohesion: 0.15
Nodes (22): AdminBooking(), metadata, Row(), NotFound(), CancelPanel(), go(), Mode, OwedRefunds() (+14 more)

### Community 25 - "Homepage Booking Search"
Cohesion: 0.13
Nodes (21): motion, ArtPicture(), BookingSearch(), onTabKey(), pick(), submit(), Labels, LABELS (+13 more)

### Community 26 - "Runtime Dependencies"
Cohesion: 0.08
Nodes (24): dependencies, aws4fetch@1.0.20, @clerk/nextjs@^7.10.0, clsx@^2.1.1, lucide-react@^1.87.0, motion@^15.0.1, next@16.4.6, pg@^8.23.1 (+16 more)

### Community 27 - "partner-buttons.tsx"
Cohesion: 0.15
Nodes (22): Lists(), metadata, RequestsPage(), Err(), RequestButton(), RespondButtons(), SafetyMenu(), useAction() (+14 more)

### Community 28 - "getCurrentUser"
Cohesion: 0.18
Nodes (19): acceptTerms(), AcceptTermsPage(), Content(), metadata, ChatListPage(), List(), metadata, CheckoutContent() (+11 more)

### Community 29 - "group-trips.ts"
Cohesion: 0.11
Nodes (31): Cross(), generateMetadata(), GroupTripPage(), Section(), sections, Tick(), GroupBookingBox(), GroupMobileBar() (+23 more)

### Community 30 - "clerk/route.ts"
Cohesion: 0.20
Nodes (16): cell(), GET(), cell(), GET(), rupees(), deletedUserSchema, envelopeSchema, POST() (+8 more)

### Community 31 - "Dev Dependencies"
Cohesion: 0.10
Nodes (27): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, prisma@^7.10.1, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@^4.23.15 (+19 more)

### Community 33 - "Offers Carousel and Motion"
Cohesion: 0.19
Nodes (19): BURST, HandArrow(), P, PalmDoodle(), Squiggle(), StampRing(), Starburst(), stroke (+11 more)

### Community 34 - "account/bookings/page.tsx"
Cohesion: 0.15
Nodes (23): ConfirmationPage(), Content(), dates(), metadata, submitReview(), BookingsPage(), dates(), List() (+15 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "Saved Destinations"
Cohesion: 0.29
Nodes (10): lucide-react, DestinationGrid(), PICKS, SaveButton(), SavedList(), EMPTY, read(), subscribe() (+2 more)

### Community 37 - "payment-actions.ts"
Cohesion: 0.14
Nodes (21): mockPayment(), orderIdSchema, outcome(), ownedOrder(), PaymentOutcome, PaymentStop, reportPaymentFailed(), startPayment() (+13 more)

### Community 38 - "mobile-navbar.tsx"
Cohesion: 0.13
Nodes (24): SiteLayout(), AuthButtons(), readSignedIn(), subscribe(), useSignedIn(), Wordmark(), DesktopNavbar(), active() (+16 more)

### Community 39 - "Go-Live Guide"
Cohesion: 0.15
Nodes (16): Ably live chat, Clerk production auth, Cloudflare R2 file storage, Going live: XOXO Travels on Vercel, /api/health endpoint, src/config/invoice.ts (GST details), /api/cron/maintenance nightly job, Post-first-deploy checklist (+8 more)

### Community 40 - "NPM Scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:env, db:deploy, db:generate, db:migrate, db:push, db:seed (+8 more)

### Community 41 - "razorpay.ts"
Cohesion: 0.19
Nodes (16): POST(), ensureCaptured(), RzpPayment, call(), capturedPayment(), keyId(), keySecret(), paymentMode() (+8 more)

### Community 42 - "holidays/page.tsx"
Cohesion: 0.14
Nodes (18): ComparePage(), INCLUSIONS, metadata, Row(), Table(), FILTER_GROUPS, Grid(), HolidaysPage() (+10 more)

### Community 43 - "Geo Distance Matching"
Cohesion: 0.12
Nodes (24): boundingBox(), haversineKm(), rad(), roughDistance(), closestPerTraveller(), Point, sharedDays(), Span (+16 more)

### Community 44 - "promos.ts"
Cohesion: 0.25
Nodes (8): appliesToLabel, getActiveOffers(), Offer, getPromoSlides(), offPct(), PromoSlide, scopeHref, scopeImage

### Community 45 - "config.ts"
Cohesion: 0.25
Nodes (12): @clerk/nextjs, react, metadata, SignInPage(), metadata, SignUpPage(), AuthSetupNotice(), clerkEnabled (+4 more)

### Community 46 - "Field"
Cohesion: 0.17
Nodes (13): joinWaitlist(), schema, WaitlistState, initial, WaitlistForm(), Loc, TripForm(), Chips() (+5 more)

### Community 48 - "seed-data.ts"
Cohesion: 0.16
Nodes (9): all, DESTINATIONS, OFFERS, PACKAGES, REVIEWS, TRIPS, db, create() (+1 more)

### Community 49 - "checkout-form.tsx"
Cohesion: 0.21
Nodes (12): CheckoutForm(), onApply(), CheckoutFormItem, CheckoutHeader(), CheckoutSteps(), Coupon, Icon, Person (+4 more)

### Community 50 - "package-form.tsx"
Cohesion: 0.15
Nodes (17): daySchema, deletePackage(), PackageInput, packageSchema, SaveResult, setPackageActive(), Day, Form (+9 more)

### Community 51 - "invoice/page.tsx"
Cohesion: 0.17
Nodes (17): server-only, Invoice(), InvoicePage(), metadata, money(), PrintButton(), financialYear(), invoice (+9 more)

### Community 52 - "reportError"
Cohesion: 0.30
Nodes (10): buildEnvelope(), Dsn, ErrorContext, frames(), hex(), parseDsn(), sendToSentry(), stripQuery() (+2 more)

### Community 53 - "offer-form.tsx"
Cohesion: 0.24
Nodes (8): deleteOffer(), OfferInput, saveOffer(), num(), OfferForm(), remove(), submit(), SCOPES

### Community 54 - "Skeleton"
Cohesion: 0.33
Nodes (6): AdminLoading(), Loading(), Loading(), Loading(), CardSkeleton(), Skeleton()

### Community 55 - "destinations.ts"
Cohesion: 0.09
Nodes (28): DestinationsPage(), GridSkeleton(), metadata, Results(), Search, DestinationPage(), generateMetadata(), generateStaticParams() (+20 more)

### Community 56 - "Button Component"
Cohesion: 0.25
Nodes (7): ButtonProps, CommonProps, LinkProps, Size, sizes, Variant, variants

### Community 57 - "PackageForm"
Cohesion: 0.22
Nodes (5): savePackage(), lines(), PackageForm(), submit(), submit()

### Community 58 - "Next.js Agent Notes"
Cohesion: 0.50
Nodes (4): Next.js Agent Rules (breaking changes, read node_modules docs), next/font (Geist), Next.js (create-next-app project), Vercel deployment

### Community 59 - "reports/page.tsx"
Cohesion: 0.31
Nodes (6): resolveReport(), metadata, reasonLabel(), who, ReportButtons(), go()

### Community 60 - "splitPayments"
Cohesion: 0.39
Nodes (4): keptMarker(), LedgerBooking, LedgerPayment, splitPayments()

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

### Community 77 - "group-trips/[id]/page.tsx"
Cohesion: 0.27
Nodes (6): EditTrip(), iso(), metadata, metadata, NewTrip(), TripForm()

### Community 78 - "verifications/actions.ts"
Cohesion: 0.60
Nodes (3): reviewVerification(), ReviewButtons(), send()

### Community 79 - "env-check.ts"
Cohesion: 0.19
Nodes (12): dotenv@^17.4.2, dotenv, problems, onRequestError(), register(), checkProductionEnv(), need(), v() (+4 more)

### Community 80 - "admin/layout.tsx"
Cohesion: 0.18
Nodes (13): AdminLayout(), Gate(), metadata, ClerkLayout(), AdminNav(), AdminUser(), links, appearance (+5 more)

### Community 82 - "compare-store.ts"
Cohesion: 0.21
Nodes (9): COMPARE_MAX, EMPTY, listeners, read(), slugs, subscribe(), onStorage(), useCompare() (+1 more)

### Community 87 - "account/page.tsx"
Cohesion: 0.13
Nodes (22): AccountPage(), Card(), Dashboard(), DashboardSkeleton(), dates(), Icon(), icons, metadata (+14 more)

## Knowledge Gaps
- **27 isolated node(s):** `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job`, `src/config/security.ts (rate limit enforcement)`, `src/config/site.ts (contact details)` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 436 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `partners/page.tsx`, `rate-limit.ts`, `(site)/offers/page.tsx`, `bookings.ts`, `app/layout.tsx`, `chat/actions.ts`, `formatINR`, `types.ts`, `doodles.tsx`, `db.ts`, `db.ts`, `storage/index.ts`, `Badge`, `holidays/[slug]/page.tsx`, `UI Kit and Tokens`, `group-trips/[slug]/page.tsx`, `(site)/group-trips/page.tsx`, `cn`, `(site)/page.tsx`, `partners/actions.ts`, `admin/trip-form.tsx`, `Button`, `Homepage Booking Search`, `Runtime Dependencies`, `partner-buttons.tsx`, `getCurrentUser`, `group-trips.ts`, `clerk/route.ts`, `Dev Dependencies`, `Offers Carousel and Motion`, `account/bookings/page.tsx`, `Saved Destinations`, `payment-actions.ts`, `mobile-navbar.tsx`, `holidays/page.tsx`, `promos.ts`, `config.ts`, `Field`, `apple-icon.tsx`, `checkout-form.tsx`, `package-form.tsx`, `invoice/page.tsx`, `offer-form.tsx`, `destinations.ts`, `Button Component`, `reports/page.tsx`, `group-trips/[id]/page.tsx`, `verifications/actions.ts`, `env-check.ts`, `admin/layout.tsx`, `compare-store.ts`, `account/page.tsx`?**
  _High betweenness centrality (0.276) - this node is a cross-community bridge._
- **What connects `/api/health endpoint`, `src/config/invoice.ts (GST details)`, `/api/cron/maintenance nightly job` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `partners/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0975609756097561 - nodes in this community are weakly interconnected._
- **Why does `react` connect `config.ts` to `partners/page.tsx`, `(site)/offers/page.tsx`, `app/layout.tsx`, `chat/actions.ts`, `db.ts`, `storage/index.ts`, `holidays/[slug]/page.tsx`, `next`, `UI Kit and Tokens`, `(site)/group-trips/page.tsx`, `cn`, `(site)/page.tsx`, `partners/actions.ts`, `admin/trip-form.tsx`, `Button`, `Homepage Booking Search`, `Runtime Dependencies`, `partner-buttons.tsx`, `getCurrentUser`, `group-trips.ts`, `clerk/route.ts`, `Dev Dependencies`, `Offers Carousel and Motion`, `account/bookings/page.tsx`, `Saved Destinations`, `payment-actions.ts`, `mobile-navbar.tsx`, `holidays/page.tsx`, `Field`, `checkout-form.tsx`, `package-form.tsx`, `invoice/page.tsx`, `offer-form.tsx`, `destinations.ts`, `Button Component`, `reports/page.tsx`, `verifications/actions.ts`, `admin/layout.tsx`, `compare-store.ts`, `account/page.tsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `rate-limit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11553030303030302 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `partners/page.tsx`, `(site)/offers/page.tsx`, `chat/actions.ts`, `db.ts`, `Badge`, `holidays/[slug]/page.tsx`, `UI Kit and Tokens`, `(site)/group-trips/page.tsx`, `(site)/page.tsx`, `partners/actions.ts`, `admin/trip-form.tsx`, `Button`, `Homepage Booking Search`, `partner-buttons.tsx`, `group-trips.ts`, `Offers Carousel and Motion`, `account/bookings/page.tsx`, `Saved Destinations`, `mobile-navbar.tsx`, `holidays/page.tsx`, `Field`, `checkout-form.tsx`, `package-form.tsx`, `Skeleton`, `destinations.ts`, `Button Component`, `PackageForm`, `admin/layout.tsx`, `compare-store.ts`, `account/page.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `(site)/offers/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09023569023569024 - nodes in this community are weakly interconnected._