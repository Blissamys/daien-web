import { NextResponse } from "next/server";
import { getLaunchReadinessItems, getLaunchReadinessSummary } from "@/lib/launch-readiness";
import { pingDatabase } from "@/lib/order-store";

export const runtime = "nodejs";

export async function GET() {
  const items = getLaunchReadinessItems();
  const dbOk = await pingDatabase();
  const dbItem = {
    key: "DATABASE_CONNECTION",
    label: "Database connection",
    ok: dbOk,
    note: dbOk ? "Reachable" : "Not reachable"
  };
  const allItems = [...items, dbItem];
  const summary = getLaunchReadinessSummary(allItems);

  return NextResponse.json(
    {
      status: summary.allRequiredReady && dbOk ? "ok" : "degraded",
      summary,
      checks: allItems
    },
    { status: summary.allRequiredReady && dbOk ? 200 : 503 }
  );
}
