# Graph Report - xoxo_travels  (2026-12-25)

## Corpus Check
- 334 files · ~197,167 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 4, .woff2 4, .woff 4)

## Summary
- 3636 nodes · 7499 edges · 251 communities (82 shown, 169 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.87)
- Token cost: 157,611 input · 0 output

## Graph Freshness
- Built from commit: `8d4e717d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- partners/page.tsx
- rate-limit.ts
- (site)/offers/page.tsx
- worker-configuration.d.ts
- realtime/index.ts
- app/layout.tsx
- chat/actions.ts
- confirm.ts
- offers-carousel.tsx
- (site)/layout.tsx
- Button
- db.ts
- storage/index.ts
- eslint.config.mjs
- holidays/[slug]/page.tsx
- ServiceWorkerGlobalScope
- cn
- group-trips/[slug]/page.tsx
- checkout.ts
- (site)/group-trips/page.tsx
- (site)/offers/page.tsx
- next
- partners/actions.ts
- Event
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
- ArtifactsRepo
- payment-actions.ts
- mobile-navbar.tsx
- Go-Live Guide
- NPM Scripts
- Console
- TransformStream
- Geo Distance Matching
- Photo
- admin/layout.tsx
- booking.ts
- server.ts
- promos.ts
- Deploying XOXO Travels on Cloudflare (Containers)
- URL
- admin/bookings/actions.ts
- security-headers.ts
- package-form.tsx
- Skeleton
- saved-list.tsx
- db.ts
- checkout/actions.ts
- Next.js Agent Notes
- partner-buttons.tsx
- URLSearchParams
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
- booking-confirmed.ts
- apple-icon.tsx
- compare-store.ts
- B. Implementation status matrix
- Container
- DurableObjectStorage
- BrowserRun
- profile/actions.ts
- Element
- Headers
- SubtleCrypto
- checkout-form.tsx
- StreamError
- Blob
- Body
- FormData
- URLPattern
- steps
- my-trips.tsx
- DurableObjectState
- ExtendableEvent
- Flagship
- WorkerEntrypoint
- Span
- R2ObjectBody
- Socket
- AgentMemoryProfile
- ByteLengthQueuingStrategy
- WritableStream
- DurableObjectTransaction
- ReadableStream
- WorkflowInstance
- WritableStreamDefaultWriter
- Ai
- AiSearchInstance
- FederatedCredentialBinding
- BrowserRunDevtools
- DurableObject
- DurableObject
- DurableObjectNamespace
- R2Bucket
- Vectorize
- AiSearchNamespace
- ReadableStreamBYOBReader
- VectorizeIndex
- pay-panel.tsx
- AiSearchItem
- AiSearchItems
- Artifacts
- D1Database
- D1PreparedStatement
- ImageHandle
- KVNamespace
- ReadableByteStreamController
- ReadableStreamDefaultReader
- StreamBinding
- StreamScopedCaptions
- TextDecoder
- tracing
- verifications/actions.ts
- AiGateway
- Comment
- DurableObjectFacets
- ForwardableEmailMessage
- ExecutionContext
- HostedImagesBinding
- HTMLRewriter
- HTMLRewriterDocumentContentHandlers
- ReadableStreamBYOBRequest
- ReadableStreamDefaultController
- StreamLiveInputHandle
- StreamLiveInputOutputs
- StreamVideoHandle
- StreamWatermarks
- SyncKvStorage
- Text
- TextEncoder
- TransformStreamDefaultController
- Table
- Workflow
- custom-worker.ts
- revenue-chart.tsx
- AbortController
- AiSearchJob
- AiSearchJobs
- AutoRAG
- cache
- Crypto
- D1DatabaseSession
- EndTag
- EventContext
- EventPluginContext
- ExecProcess
- HTMLRewriterElementContentHandlers
- ImagesBinding
- ImageTransformationResult
- ImageTransformer
- MediaTransformationResult
- Performance
- Queue
- R2MultipartUpload
- StreamScopedDownloads
- Module
- WebSocketRequestResponsePair
- AgentMemoryNamespace
- BasicImageTransformations
- CacheContext
- NodeStyleServer
- PipelineTransformationEntrypoint
- WorkflowEntrypoint
- WorkflowStep
- ColoLocalActorNamespace
- DurableObjectId
- HelloWorldBinding
- HyperdriveDynamicApi
- MediaTransformer
- Message
- MessageBatch
- RequestInitCfPropertiesVaryHeader
- SqlStorage
- StreamLiveInputs
- ToMarkdownService
- Global
- Memory
- WorkerLoader
- WorkerStub
- WritableStreamDefaultController
- pg@^8.23.1
- AnalyticsEngineDataset
- AnalyticsSQLBinding
- ArtifactsTreeEntry
- __BaseEnv_Env
- CacheStorage
- Pipeline
- NonRetryableError
- CloudflareAccessContext
- DispatchNamespace
- DocumentEnd
- DOMException
- EventListenerObject
- Hyperdrive
- IncomingRequestCfPropertiesBotManagement
- MediaBinding
- MediaTransformationGenerator
- MessageChannel
- Navigator
- OidcTokenBinding
- R2Checksums
- RateLimit
- RealtimeKitBinding
- ResponseFunctionToolCall
- StubBase
- ScheduledController
- Scheduler
- SecretsStoreSecret
- SendEmail
- StreamLiveInputVideos
- StreamVideos
- TraceItemFetchEventInfoRequest
- UnsafeTraceMetrics
- CompileError
- Instance
- RuntimeError
- WebSearch
- Base_Ai_Cf_Google_Gemma_4_26B_A4B_It
- __DURABLE_OBJECT_BRAND
- onRequest
- __RPC_STUB_BRAND
- __RPC_TARGET_BRAND
- __WORKER_ENTRYPOINT_BRAND
- __WORKFLOW_ENTRYPOINT_BRAND

## God Nodes (most connected - your core abstractions)
1. `next` - 151 edges
2. `cn()` - 146 edges
3. `Button()` - 111 edges
4. `formatINR()` - 90 edges
5. `react` - 81 edges
6. `db` - 57 edges
7. `Badge()` - 54 edges
8. `getCurrentUser` - 50 edges
9. `adminOr404()` - 45 edges
10. `AdminHeader()` - 41 edges

## Surprising Connections (you probably didn't know these)
- `3. Security` --references--> `safeNext()`  [INFERRED]
  docs/PRODUCTION-AUDIT.md → src/config/terms.ts
- `3. Security` --references--> `adminOr404()`  [INFERRED]
  docs/PRODUCTION-AUDIT.md → src/lib/auth/admin.ts
- `3. Security` --references--> `assertAdmin()`  [INFERRED]
  docs/PRODUCTION-AUDIT.md → src/lib/auth/admin.ts
- `3. Security` --references--> `roleForEmail()`  [INFERRED]
  docs/PRODUCTION-AUDIT.md → src/lib/auth/user-sync.ts
- `5. Background processing and reliability` --references--> `planRefund()`  [INFERRED]
  docs/PRODUCTION-AUDIT.md → src/lib/payments/refund-plan.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Production third-party services for go-live** — docs_go_live_supabase, docs_go_live_clerk, docs_go_live_razorpay, docs_go_live_resend, docs_go_live_cloudflare_r2, docs_go_live_ably, docs_go_live_upstash, docs_go_live_sentry [EXTRACTED 0.95]

## Communities (251 total, 169 thin omitted)

### Community 0 - "partners/page.tsx"
Cohesion: 0.15
Nodes (23): Content(), date(), Empty(), Matches(), MatchesHeading(), MatchesSkeleton(), metadata, Notice() (+15 more)

### Community 1 - "rate-limit.ts"
Cohesion: 0.20
Nodes (17): RateRule, rateRules, requireUpstashInProduction, g, hit(), ipFrom(), LimitResult, rateLimitMode() (+9 more)

### Community 2 - "(site)/offers/page.tsx"
Cohesion: 0.13
Nodes (16): metadata, pillars, values, metadata, metadata, contact, metadata, Part (+8 more)

### Community 3 - "worker-configuration.d.ts"
Cohesion: 0.00
Nodes (1013): RFC-2253, RFC-3339, RFC-5246, RFC-9440, AgentMemoryGetSummaryOptions, AgentMemoryGetSummaryResponse, AgentMemoryIncomingMemory, AgentMemoryIngestOptions (+1005 more)

### Community 4 - "realtime/index.ts"
Cohesion: 0.22
Nodes (15): GET(), ablyKey(), connectUrl(), g, localBus, publish(), real(), RealtimeEvent (+7 more)

### Community 5 - "app/layout.tsx"
Cohesion: 0.15
Nodes (14): GlobalError(), metadata, RootLayout(), viewport, SiteError(), ErrorListener(), bricolage, bricolageRupee (+6 more)

### Community 6 - "chat/actions.ts"
Cohesion: 0.13
Nodes (27): access(), connectChat(), imagePrefix(), markRead(), requestChatImage(), sendMessage(), ChatRoom(), onPhoto() (+19 more)

### Community 7 - "confirm.ts"
Cohesion: 0.23
Nodes (14): server-only, eventSchema, paymentEntity, POST(), refundFailed(), alertStaff(), esc(), ensureInvoiceNumber() (+6 more)

### Community 8 - "offers-carousel.tsx"
Cohesion: 0.08
Nodes (41): motion, ArtPicture(), BookingSearch(), onTabKey(), pick(), submit(), Labels, LABELS (+33 more)

### Community 9 - "(site)/layout.tsx"
Cohesion: 0.36
Nodes (7): SiteLayout(), FooterGate(), MobileBottomNav(), tabs, MotionProvider(), CompareTray(), hasOwnBottomBar()

### Community 10 - "Button"
Cohesion: 0.10
Nodes (38): AdminBookings(), metadata, STATUSES, AdminCustomer(), metadata, AdminCustomers(), AdminDestinations(), metadata (+30 more)

### Community 11 - "db.ts"
Cohesion: 0.09
Nodes (35): zod, removePhotoAdmin(), setDiscoverableAdmin(), deleteDestination(), DestinationInput, refresh(), Result, saveDestination() (+27 more)

### Community 12 - "storage/index.ts"
Cohesion: 0.22
Nodes (20): GET(), TYPES, GET(), TYPES, PUT(), assertKey(), Bucket, createUpload() (+12 more)

### Community 13 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 14 - "holidays/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ComparePage(), INCLUSIONS, metadata, Row(), Table(), Cross(), generateMetadata(), inclusionLabel (+18 more)

### Community 15 - "ServiceWorkerGlobalScope"
Cohesion: 0.04
Nodes (7): AbortSignal, EventSource, EventTarget, MessagePort, ServiceWorkerGlobalScope, WebSocket, WorkerGlobalScope

### Community 16 - "cn"
Cohesion: 0.09
Nodes (35): react, metadata, Page(), Chips(), Values, AutoScroller(), Tone, tones (+27 more)

### Community 17 - "group-trips/[slug]/page.tsx"
Cohesion: 0.10
Nodes (27): alt, contentType, Image(), size, alt, contentType, generateStaticParams(), Image() (+19 more)

### Community 18 - "checkout.ts"
Cohesion: 0.06
Nodes (50): all, DESTINATIONS, OFFERS, PACKAGES, REVIEWS, TRIPS, db, Campaign (+42 more)

### Community 19 - "(site)/group-trips/page.tsx"
Cohesion: 0.12
Nodes (22): Grid(), GroupTripsPage(), metadata, monthChip(), Results(), STYLES, FILTER_GROUPS, Grid() (+14 more)

### Community 20 - "(site)/offers/page.tsx"
Cohesion: 0.14
Nodes (24): AboutPage(), metadata, OffersPage(), till, CancellationPolicy(), PrivacyPolicy(), Terms(), metadata (+16 more)

### Community 21 - "next"
Cohesion: 0.14
Nodes (26): next, metadata, EditDestination(), metadata, metadata, NewDestination(), EditTrip(), iso() (+18 more)

### Community 22 - "partners/actions.ts"
Cohesion: 0.20
Nodes (16): checkTrip(), declareTrip(), readyUser(), reasons, Result, sendRequest(), tripSchema, updateTrip() (+8 more)

### Community 23 - "Event"
Cohesion: 0.06
Nodes (6): CloseEvent, CustomEvent, ErrorEvent, Event, MessageEvent, PromiseRejectionEvent

### Community 24 - "razorpay.ts"
Cohesion: 0.25
Nodes (11): ensureCaptured(), RzpPayment, call(), capturedPayment(), keyId(), keySecret(), paymentMode(), real() (+3 more)

### Community 25 - "(site)/page.tsx"
Cohesion: 0.13
Nodes (30): lucide-react, HomePage(), jsonLd, metadata, CustomerReviews(), fmt(), month, DestinationGrid() (+22 more)

### Community 26 - "Runtime Dependencies"
Cohesion: 0.08
Nodes (24): dependencies, aws4fetch@1.0.20, @clerk/nextjs@^7.10.0, clsx@^2.1.1, lucide-react@^1.87.0, motion@^15.0.1, next@^16.5.3, @opennextjs/cloudflare@^1.21.2 (+16 more)

### Community 27 - "partner-buttons.tsx"
Cohesion: 0.28
Nodes (11): RequestButton(), Block(), cap(), Chips(), dLong, dShort, PartnerCard(), Photo() (+3 more)

### Community 28 - "account/bookings/page.tsx"
Cohesion: 0.15
Nodes (23): ConfirmationPage(), Content(), dates(), metadata, submitReview(), BookingsPage(), dates(), List() (+15 more)

### Community 29 - "formatINR"
Cohesion: 0.10
Nodes (38): DestinationPage(), generateMetadata(), generateStaticParams(), Image(), Cross(), generateMetadata(), generateStaticParams(), GroupTripPage() (+30 more)

### Community 30 - "clerk/route.ts"
Cohesion: 0.20
Nodes (16): cell(), GET(), cell(), GET(), rupees(), deletedUserSchema, envelopeSchema, POST() (+8 more)

### Community 31 - "Dev Dependencies"
Cohesion: 0.11
Nodes (24): devDependencies, prisma@^7.10.1, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@^4.23.15, @types/node@^20, @types/pg@^8.23.1, @types/react@^19 (+16 more)

### Community 32 - "Admin Loading States"
Cohesion: 0.08
Nodes (6): AdminLoading(), Loading(), Loading(), Loading(), CardSkeleton(), Skeleton()

### Community 33 - "invoice/page.tsx"
Cohesion: 0.23
Nodes (12): Invoice(), InvoicePage(), metadata, money(), PrintButton(), financialYear(), invoice, ones (+4 more)

### Community 34 - "account/page.tsx"
Cohesion: 0.15
Nodes (20): AccountPage(), Card(), Dashboard(), DashboardSkeleton(), dates(), Icon(), icons, metadata (+12 more)

### Community 35 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 36 - "ArtifactsRepo"
Cohesion: 0.07
Nodes (6): ArtifactsRepo, Disposable, HyperdriveDynamic, RealtimeKitMeeting, SqlStorageCursor, WorkflowInstanceSubscription

### Community 37 - "payment-actions.ts"
Cohesion: 0.14
Nodes (20): mockPayment(), orderIdSchema, outcome(), ownedOrder(), PaymentOutcome, PaymentStop, reportPaymentFailed(), startPayment() (+12 more)

### Community 38 - "mobile-navbar.tsx"
Cohesion: 0.17
Nodes (18): AuthButtons(), readSignedIn(), subscribe(), useSignedIn(), Wordmark(), DesktopNavbar(), active(), under() (+10 more)

### Community 39 - "Go-Live Guide"
Cohesion: 0.15
Nodes (16): Ably live chat, Clerk production auth, Cloudflare R2 file storage, Going live: XOXO Travels on Vercel, /api/health endpoint, src/config/invoice.ts (GST details), /api/cron/maintenance nightly job, Post-first-deploy checklist (+8 more)

### Community 40 - "NPM Scripts"
Cohesion: 0.12
Nodes (16): scripts, build, check:env, db:deploy, db:generate, db:migrate, db:push, db:seed (+8 more)

### Community 42 - "TransformStream"
Cohesion: 0.10
Nodes (7): CompressionStream, DecompressionStream, FixedLengthStream, IdentityTransformStream, TextDecoderStream, TextEncoderStream, TransformStream

### Community 43 - "Geo Distance Matching"
Cohesion: 0.12
Nodes (24): boundingBox(), haversineKm(), rad(), roughDistance(), closestPerTraveller(), Point, sharedDays(), Span (+16 more)

### Community 44 - "Photo"
Cohesion: 0.22
Nodes (9): DestinationsPage(), GridSkeleton(), metadata, Results(), Search, DestinationCard(), Gallery(), Photo() (+1 more)

### Community 45 - "admin/layout.tsx"
Cohesion: 0.12
Nodes (23): @clerk/nextjs, AdminLayout(), Gate(), metadata, ClerkLayout(), metadata, SignInPage(), metadata (+15 more)

### Community 46 - "booking.ts"
Cohesion: 0.18
Nodes (15): 3. Security, joinWaitlist(), schema, WaitlistState, GroupBookingBox(), Props, initial, WaitlistForm() (+7 more)

### Community 47 - "server.ts"
Cohesion: 0.23
Nodes (13): authorized(), GET(), buildEnvelope(), Dsn, ErrorContext, frames(), hex(), parseDsn() (+5 more)

### Community 48 - "promos.ts"
Cohesion: 0.18
Nodes (12): CouponCode(), dLong, TONES, toOffer(), appliesToLabel, getActiveOffers(), Offer, getPromoSlides() (+4 more)

### Community 49 - "Deploying XOXO Travels on Cloudflare (Containers)"
Cohesion: 0.18
Nodes (10): Build-time file: `.env.production` (in the project folder, never committed), Check after deploying, Connect the domain, Deploying XOXO Travels on Cloudflare (Containers), Every deploy, Limits of this setup, One-time setup, Outside services, once the domain works (+2 more)

### Community 51 - "admin/bookings/actions.ts"
Cohesion: 0.14
Nodes (24): cancelBooking(), completeRefund(), load(), Loaded, notify(), reference, refundOwedPayment(), Result (+16 more)

### Community 52 - "security-headers.ts"
Cohesion: 0.16
Nodes (10): 5. Background processing and reliability, nextConfig, cspMode, ExistingRefund, planRefund(), buildCsp(), clerkHost(), origin() (+2 more)

### Community 53 - "package-form.tsx"
Cohesion: 0.07
Nodes (43): daySchema, deletePackage(), PackageInput, packageSchema, savePackage(), SaveResult, setPackageActive(), DestinationForm() (+35 more)

### Community 54 - "Skeleton"
Cohesion: 0.14
Nodes (28): acceptTerms(), AcceptTermsPage(), Content(), metadata, ChatPage(), metadata, Room(), ChatListPage() (+20 more)

### Community 55 - "saved-list.tsx"
Cohesion: 0.28
Nodes (10): metadata, SavedPage(), SaveButton(), SavedList(), searchDestinations(), EMPTY, read(), subscribe() (+2 more)

### Community 56 - "db.ts"
Cohesion: 0.18
Nodes (10): resolveReport(), metadata, reasonLabel(), who, ReportButtons(), go(), connectionErrorCodes, create() (+2 more)

### Community 57 - "checkout/actions.ts"
Cohesion: 0.17
Nodes (13): AlreadySettled, applyCoupon(), bookingSchema, BookingState, CouponState, createBooking(), makeReference(), person (+5 more)

### Community 58 - "Next.js Agent Notes"
Cohesion: 0.50
Nodes (4): Next.js Agent Rules (breaking changes, read node_modules docs), next/font (Geist), Next.js (create-next-app project), Vercel deployment

### Community 59 - "partner-buttons.tsx"
Cohesion: 0.28
Nodes (13): blockUser(), me(), reportUser(), respondRequest(), setDiscoverable(), withdrawRequest(), DiscoverableToggle(), Err() (+5 more)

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
Cohesion: 0.19
Nodes (12): dotenv@^17.4.2, dotenv, problems, onRequestError(), register(), checkProductionEnv(), need(), v() (+4 more)

### Community 80 - "booking-confirmed.ts"
Cohesion: 0.30
Nodes (9): bookingConfirmedEmail(), dates(), esc(), sendBookingConfirmation(), Email, real(), sendEmail(), dayStart() (+1 more)

### Community 82 - "compare-store.ts"
Cohesion: 0.21
Nodes (9): COMPARE_MAX, EMPTY, listeners, read(), slugs, subscribe(), onStorage(), useCompare() (+1 more)

### Community 83 - "B. Implementation status matrix"
Cohesion: 0.13
Nodes (14): 1. Frontend performance, 2. Backend and database, 4. Scalability and infrastructure, 6. Database reliability and backup, 7. Monitoring, logging, observability, 8. Testing and deployment, 9. Performance metrics, A. Executive summary (+6 more)

### Community 87 - "profile/actions.ts"
Cohesion: 0.11
Nodes (33): checkUpload(), confirmPhoto(), docTypes, genders, idBlocked(), me(), profileSchema, removePhoto() (+25 more)

### Community 91 - "checkout-form.tsx"
Cohesion: 0.23
Nodes (11): CheckoutForm(), onSubmit(), CheckoutFormItem, CheckoutHeader(), CheckoutSteps(), Coupon, Icon, Person (+3 more)

### Community 92 - "StreamError"
Cohesion: 0.15
Nodes (13): AlreadyUploadedError, BadRequestError, ForbiddenError, InternalError, InvalidURLError, MaxFileSizeError, NotFoundError, QuotaReachedError (+5 more)

### Community 94 - "Body"
Cohesion: 0.15
Nodes (3): Body, Request, Response

### Community 97 - "steps"
Cohesion: 0.17
Nodes (11): runs-on, steps, jobs, check, name, on, run, uses (+3 more)

### Community 98 - "my-trips.tsx"
Cohesion: 0.32
Nodes (9): endTrip(), dLong, dShort, EndTrip(), MyTrips(), status(), Collapsible(), ConfirmButton() (+1 more)

### Community 100 - "ExtendableEvent"
Cohesion: 0.17
Nodes (6): EmailEvent, ExtendableEvent, FetchEvent, QueueEvent, ScheduledEvent, TailEvent

### Community 107 - "ByteLengthQueuingStrategy"
Cohesion: 0.22
Nodes (3): ByteLengthQueuingStrategy, CountQueuingStrategy, QueuingStrategy

### Community 115 - "FederatedCredentialBinding"
Cohesion: 0.25
Nodes (6): AnthropicCredentialBinding, AwsCredentialBinding, AzureCredentialBinding, FederatedCredentialBinding, GcpCredentialBinding, OpenAiCredentialBinding

### Community 125 - "pay-panel.tsx"
Cohesion: 0.60
Nodes (5): MockBox(), PayNowButton(), PayPanel(), usePayment(), runMock()

### Community 139 - "verifications/actions.ts"
Cohesion: 0.60
Nodes (3): reviewVerification(), ReviewButtons(), send()

### Community 161 - "revenue-chart.tsx"
Cohesion: 0.67
Nodes (3): Day, RevenueChart(), short()

### Community 185 - "BasicImageTransformations"
Cohesion: 0.67
Nodes (3): BasicImageTransformations, RequestInitCfPropertiesImage, RequestInitCfPropertiesImageDraw

### Community 198 - "RequestInitCfPropertiesVaryHeader"
Cohesion: 0.67
Nodes (3): RequestInitCfPropertiesVaryAcceptHeader, RequestInitCfPropertiesVaryAcceptLanguageHeader, RequestInitCfPropertiesVaryHeader

## Knowledge Gaps
- **37 isolated node(s):** `RFC-5246`, `RFC-2253`, `RFC-9440`, `RFC-3339`, `onRequest` (+32 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 2249 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **169 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `partners/page.tsx`, `rate-limit.ts`, `(site)/offers/page.tsx`, `app/layout.tsx`, `confirm.ts`, `offers-carousel.tsx`, `(site)/layout.tsx`, `Button`, `db.ts`, `storage/index.ts`, `verifications/actions.ts`, `holidays/[slug]/page.tsx`, `cn`, `group-trips/[slug]/page.tsx`, `checkout.ts`, `(site)/group-trips/page.tsx`, `(site)/offers/page.tsx`, `partners/actions.ts`, `(site)/page.tsx`, `Runtime Dependencies`, `account/bookings/page.tsx`, `formatINR`, `clerk/route.ts`, `Dev Dependencies`, `invoice/page.tsx`, `account/page.tsx`, `payment-actions.ts`, `mobile-navbar.tsx`, `Photo`, `admin/layout.tsx`, `booking.ts`, `server.ts`, `promos.ts`, `admin/bookings/actions.ts`, `security-headers.ts`, `package-form.tsx`, `Skeleton`, `saved-list.tsx`, `db.ts`, `partner-buttons.tsx`, `button.tsx`, `env-check.ts`, `booking-confirmed.ts`, `apple-icon.tsx`, `compare-store.ts`, `profile/actions.ts`, `checkout-form.tsx`, `my-trips.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `RFC-5246`, `RFC-2253`, `RFC-9440` to the rest of the system?**
  _37 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `(site)/offers/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `partners/page.tsx`, `chat/actions.ts`, `offers-carousel.tsx`, `(site)/layout.tsx`, `Button`, `holidays/[slug]/page.tsx`, `(site)/group-trips/page.tsx`, `(site)/offers/page.tsx`, `next`, `partners/actions.ts`, `(site)/page.tsx`, `partner-buttons.tsx`, `account/bookings/page.tsx`, `formatINR`, `Admin Loading States`, `account/page.tsx`, `mobile-navbar.tsx`, `Photo`, `admin/layout.tsx`, `booking.ts`, `promos.ts`, `package-form.tsx`, `Skeleton`, `saved-list.tsx`, `partner-buttons.tsx`, `button.tsx`, `compare-store.ts`, `checkout-form.tsx`, `my-trips.tsx`, `pay-panel.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `worker-configuration.d.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0019665683382497543 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `partners/page.tsx`, `app/layout.tsx`, `chat/actions.ts`, `offers-carousel.tsx`, `(site)/layout.tsx`, `Button`, `db.ts`, `verifications/actions.ts`, `holidays/[slug]/page.tsx`, `(site)/group-trips/page.tsx`, `(site)/offers/page.tsx`, `partners/actions.ts`, `(site)/page.tsx`, `Runtime Dependencies`, `partner-buttons.tsx`, `account/bookings/page.tsx`, `clerk/route.ts`, `Dev Dependencies`, `invoice/page.tsx`, `account/page.tsx`, `payment-actions.ts`, `mobile-navbar.tsx`, `Photo`, `admin/layout.tsx`, `booking.ts`, `promos.ts`, `admin/bookings/actions.ts`, `package-form.tsx`, `Skeleton`, `saved-list.tsx`, `db.ts`, `partner-buttons.tsx`, `button.tsx`, `compare-store.ts`, `profile/actions.ts`, `checkout-form.tsx`, `my-trips.tsx`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `chat/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13068181818181818 - nodes in this community are weakly interconnected._