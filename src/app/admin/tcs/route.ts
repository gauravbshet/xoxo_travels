import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/current-user";

/* CSV of TCS collected, for quarterly TCS returns. Only bookings where money was actually received
   (confirmed, completed, or later cancelled/refunded: the refunded share is in the booking notes).
   ?from=YYYY-MM-DD&to=YYYY-MM-DD filters by invoice date. Same cell escaping as the waitlist export. */
const cell = (v: string | number) => {
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const rupees = (paise: number) => (paise / 100).toFixed(2);

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin" || !db) return new Response("Not found", { status: 404 });
  const q = new URL(req.url).searchParams;
  const from = q.get("from"), to = q.get("to");
  const rows = await db.booking.findMany({
    where: {
      tcs: { gt: 0 }, invoiceNumber: { not: null },
      ...((from && ISO.test(from)) || (to && ISO.test(to)) ? { invoiceDate: { ...(from && ISO.test(from) && { gte: new Date(from) }), ...(to && ISO.test(to) && { lt: new Date(new Date(to).getTime() + 86_400_000) }) } } : {}),
    },
    orderBy: { invoiceDate: "asc" },
    select: { reference: true, invoiceNumber: true, invoiceDate: true, status: true, pan: true, subtotal: true, discount: true, tax: true, tcs: true, total: true, travelerDetails: true },
  });
  const head = ["Invoice", "Invoice date", "Booking", "Status", "Lead traveller", "PAN", "Taxable value", "GST", "Amount TCS charged on", "TCS", "Total received"];
  const body = rows.map((b) => [
    b.invoiceNumber!, b.invoiceDate?.toISOString().slice(0, 10) ?? "", b.reference, b.status,
    (b.travelerDetails as { contact?: { name?: string } } | null)?.contact?.name ?? "", b.pan ?? "",
    rupees(b.subtotal - b.discount), rupees(b.tax), rupees(b.total - b.tcs), rupees(b.tcs), rupees(b.total),
  ]);
  const csv = [head, ...body].map((r) => r.map(cell).join(",")).join("\r\n");
  return new Response(`\uFEFF${csv}`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="tcs${from ? `-${from}` : ""}${to ? `-to-${to}` : ""}.csv"`, "Cache-Control": "no-store" },
  });
}
