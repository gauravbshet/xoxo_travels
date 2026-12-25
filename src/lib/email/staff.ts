import "server-only";
import { site } from "@/config/site";
import { siteUrl } from "@/lib/site-url";
import { reportError } from "@/lib/monitoring/server";
import { sendEmail } from "./send";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>");

/** Emails the staff inbox about something that needs a person, such as money we owe back. Never throws. */
export async function alertStaff(subject: string, detail: string, reference?: string) {
  const text = `${detail}\n\nOpen: ${siteUrl}${reference ? `/admin/bookings/${reference}` : "/admin"}`;
  await sendEmail({ to: site.alertsEmail, subject: `[XOXO admin] ${subject}`, text, html: `<p>${esc(text)}</p>` })
    .catch((e) => reportError(e, { tags: { area: "email", kind: "staff-alert" } }));
}
