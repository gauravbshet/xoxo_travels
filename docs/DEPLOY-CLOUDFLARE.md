# Deploying XOXO Travels on Cloudflare (Containers)

The site runs as a normal Node.js server inside a Cloudflare Container. A small Worker
(`cloudflare/worker.js`) receives every request for `xoxo.travel`, starts the container if it is asleep,
and forwards the request. The same Worker runs the maintenance job every 15 minutes.

| File | What it does |
|---|---|
| `Dockerfile` | Builds the site (`next build`, standalone) and packages it as a Linux image |
| `.dockerignore` | Keeps `node_modules`, dev env files and the git history out of the image |
| `wrangler.jsonc` | The Worker, the container, and the 15-minute schedule |
| `cloudflare/worker.js` | Starts the container, forwards requests, passes in the settings, runs the schedule |

## One-time setup

1. **Workers Paid plan.** Containers are part of Cloudflare's paid Workers plan. Check the current price on
   Cloudflare's pricing page before you start.
2. **Docker Desktop.** Install it and keep it running: `wrangler deploy` builds the image on your computer.
3. **Domain on Cloudflare.** At GoDaddy, set the nameservers to the two Cloudflare gives you
   (Cloudflare dashboard → Add a site → xoxo.travel). Skip if this is already done.
4. **Log in:**
   ```powershell
   npx wrangler login
   ```

## Settings

### Build-time file: `.env.production` (in the project folder, never committed)

The Docker build reads it so public values are built into the pages and pages can be pre-built from the
live database. It is **not** shipped: the final image deletes every env file.

```
NEXT_PUBLIC_SITE_URL=https://xoxo.travel
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=<live key>
NEXT_PUBLIC_RAZORPAY_KEY_ID=<live key id; test key while testing>
NEXT_PUBLIC_MEDIA_BASE_URL=https://media.xoxo.travel
NEXT_PUBLIC_SENTRY_DSN=<optional>
DATABASE_URL=<production database, pooled, port 6543>
```

Your development `.env` and `.env.local` are kept out of the build by `.dockerignore`.

### Runtime secrets (stored in Cloudflare, passed into the container at start)

Run once per setting; each asks you to paste the value:

```powershell
npx wrangler secret put DATABASE_URL
```

Do the same for every name below. The list must match `SETTINGS` in `cloudflare/worker.js`: a setting that
is not in that list never reaches the site.

- `NEXT_PUBLIC_SITE_URL` (`https://xoxo.travel`), `DATABASE_URL`, `DIRECT_DATABASE_URL`
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CLERK_WEBHOOK_SECRET`
- `CRON_SECRET`
- `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
- `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_ENDPOINT`, `S3_PUBLIC_URL`, `S3_BUCKET_PUBLIC`, `S3_BUCKET_PRIVATE`
- `NEXT_PUBLIC_MEDIA_BASE_URL`, `UPLOAD_MAX_MB_PHOTO`, `UPLOAD_MAX_MB_ID`
- `ABLY_API_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
- `NEXT_PUBLIC_SENTRY_DSN`, `PARTNER_MATCH_RADIUS_KM`, `ADMIN_EMAILS`

`RAZORPAY_KEY_SECRET` appears twice in the development `.env`; make sure you paste the right one.

## Every deploy

```powershell
npm run typecheck
```
```powershell
npm test
```
```powershell
npx prisma migrate deploy
```
Run migrations with `DATABASE_URL` / `DIRECT_DATABASE_URL` pointing at the production database.
```powershell
npx wrangler deploy
```

The first deploy uploads the image and can take several minutes before the site answers. After that, a
visitor who arrives while the container is asleep (no requests for an hour) waits a few seconds for it to
start.

## Connect the domain

Cloudflare dashboard → Workers & Pages → `xoxo-travels` → Settings → Domains & Routes → Add →
Custom domain → `xoxo.travel` (and `www.xoxo.travel` if you use it).

## Outside services, once the domain works

- **Razorpay:** webhook `https://xoxo.travel/api/webhooks/razorpay` with events `payment.captured`,
  `order.paid`, `payment.failed`, `refund.failed`; automatic capture on.
- **Clerk:** production instance for `xoxo.travel`, live keys in the settings above; webhook
  `https://xoxo.travel/api/webhooks/clerk`.
- **R2:** add `https://xoxo.travel` to the CORS policy of both buckets.
- **Resend:** verify the sending domain, or alert and confirmation emails only reach your own Resend account.

## Check after deploying

- Home page and a package page load (an overseas one shows "plus GST and 2% TCS").
- Signed out, `/checkout` goes to sign-in, and back to checkout afterwards.
- Signing in shows the Terms screen once; accepting it lets you through.
- An admin edit to a package shows on the site.
- One booking and payment with Razorpay **test** keys, then the invoice and the admin TCS report.
- Logs: `npx wrangler tail`.

## Limits of this setup

- One container instance serves the whole site (1/4 vCPU, 1 GiB, `basic`). Fine for launch traffic.
  To scale, raise `INSTANCE` in `cloudflare/worker.js` or route to several named instances.
- Uploads go to R2, never to the container's disk, which is wiped when it restarts.
