import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { countPaidOrders, listPaidOrders, summarizePaidOrders } from "@/lib/order-store";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from") ?? undefined;
  const to = searchParams.get("to") ?? undefined;
  const q = searchParams.get("q") ?? undefined;
  const sort = searchParams.get("sort") ?? "created_desc";
  const limit = Number(searchParams.get("limit") ?? "100");
  const offset = Number(searchParams.get("offset") ?? "0");

  const [orders, total, summary] = await Promise.all([
    listPaidOrders({
      limit: Number.isFinite(limit) ? limit : 100,
      offset: Number.isFinite(offset) ? offset : 0,
      from,
      to,
      q,
      sort: sort as "created_desc" | "created_asc" | "amount_desc" | "amount_asc"
    }),
    countPaidOrders({ from, to, q }),
    summarizePaidOrders({ from, to, q })
  ]);
  return NextResponse.json({
    configured: Boolean(process.env.DATABASE_URL),
    total,
    count: orders.length,
    summary,
    orders
  });
}
