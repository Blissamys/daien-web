import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listPaidOrders } from "@/lib/order-store";

export const runtime = "nodejs";

function escapeCsv(value: string) {
  const escaped = value.replace(/"/g, "\"\"");
  return `"${escaped}"`;
}

export async function GET(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from") ?? undefined;
  const to = searchParams.get("to") ?? undefined;
  const q = searchParams.get("q") ?? undefined;
  const sort = searchParams.get("sort") ?? "created_desc";
  const limit = Number(searchParams.get("limit") ?? "1000");

  const orders = await listPaidOrders({
    limit: Number.isFinite(limit) ? limit : 1000,
    from,
    to,
    q,
    sort: sort as "created_desc" | "created_asc" | "amount_desc" | "amount_asc"
  });

  const lines = [
    ["order_id", "customer_email", "amount_minor", "currency", "created_at"].join(","),
    ...orders.map((order) =>
      [
        escapeCsv(order.checkoutSessionId),
        escapeCsv(order.customerEmail ?? ""),
        String(order.amountTotal ?? ""),
        escapeCsv(order.currency ?? ""),
        escapeCsv(order.createdAt)
      ].join(",")
    )
  ];

  const csv = lines.join("\n");
  const now = new Date().toISOString().slice(0, 10);

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="Daneenon-orders-${now}.csv"`
    }
  });
}
