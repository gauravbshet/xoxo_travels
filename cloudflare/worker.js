import { DurableObject } from "cloudflare:workers";

const PORT = 3000;
// Container size: 1/4 vCPU, 1 GiB. Next.js needs more than "lite" (256 MiB).
const INSTANCE = "basic";
// Stop the container after this long without requests; the next visitor waits a few seconds for it to start.
const IDLE_MS = 60 * 60 * 1000;

// Worker secrets and vars passed into the container as environment variables. Add new settings here too.
const SETTINGS = [
  "NEXT_PUBLIC_SITE_URL", "DATABASE_URL", "DIRECT_DATABASE_URL",
  "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", "CLERK_SECRET_KEY", "CLERK_WEBHOOK_SECRET",
  "CRON_SECRET",
  "NEXT_PUBLIC_RAZORPAY_KEY_ID", "RAZORPAY_KEY_ID", "RAZORPAY_KEY_SECRET", "RAZORPAY_WEBHOOK_SECRET",
  "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY", "S3_ENDPOINT", "S3_PUBLIC_URL", "S3_BUCKET_PUBLIC", "S3_BUCKET_PRIVATE",
  "NEXT_PUBLIC_MEDIA_BASE_URL", "UPLOAD_MAX_MB_PHOTO", "UPLOAD_MAX_MB_ID",
  "ABLY_API_KEY", "RESEND_API_KEY", "EMAIL_FROM",
  "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN",
  "NEXT_PUBLIC_SENTRY_DSN", "PARTNER_MATCH_RADIUS_KM", "ADMIN_EMAILS",
];

/* One Durable Object owns the container: starts it on the first request, waits until the
   server answers, then forwards requests to it. shortcut: one instance, add a pool of names if traffic needs more. */
export class Site extends DurableObject {
  ready = null;

  start() {
    const c = this.ctx.container;
    if (c.running && this.ready) return this.ready;
    this.ready = (async () => {
      if (!c.running) {
        const env = { NODE_ENV: "production", PORT: String(PORT), HOSTNAME: "0.0.0.0" };
        for (const k of SETTINGS) if (typeof this.env[k] === "string") env[k] = this.env[k];
        c.start({ image: c.images.base, instance: INSTANCE, enableInternet: true, env });
      }
      await c.setInactivityTimeout(IDLE_MS);
      // Any HTTP answer means the server is up (health can say 503 if the database is briefly down).
      for (let i = 0; i < 90; i++) {
        try { await c.getTcpPort(PORT).fetch("http://container/api/health"); return; } catch {}
        await new Promise((r) => setTimeout(r, 1000));
      }
      throw new Error("The site container did not start within 90 seconds.");
    })().catch((e) => { this.ready = null; throw e; });
    return this.ready;
  }

  async fetch(request) {
    await this.start();
    const url = new URL(request.url);
    // Keep the visitor's host so Next.js, Clerk and server actions see the real domain.
    const forwarded = new Request(`http://${url.host}${url.pathname}${url.search}`, request);
    forwarded.headers.set("x-forwarded-host", url.host);
    forwarded.headers.set("x-forwarded-proto", url.protocol.replace(":", ""));
    return this.ctx.container.getTcpPort(PORT).fetch(forwarded);
  }
}

const worker = {
  fetch(request, env) {
    return env.SITE.getByName("site").fetch(request);
  },
  scheduled(_controller, env, ctx) {
    const req = new Request(`${env.NEXT_PUBLIC_SITE_URL}/api/cron/maintenance`, { headers: { authorization: `Bearer ${env.CRON_SECRET}` } });
    ctx.waitUntil(env.SITE.getByName("site").fetch(req));
  },
};

export default worker;
