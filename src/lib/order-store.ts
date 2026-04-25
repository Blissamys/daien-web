import { neon } from "@neondatabase/serverless";

export type PaidOrder = {
  checkoutSessionId: string;
  customerEmail: string | null;
  amountTotal: number | null;
  currency: string | null;
  createdAt: string;
};

export type PaidOrderQuery = {
  limit?: number;
  offset?: number;
  from?: string;
  to?: string;
  q?: string;
  sort?: "created_desc" | "created_asc" | "amount_desc" | "amount_asc";
};

export type PaidOrderSummary = {
  count: number;
  revenueMinor: number;
  averageMinor: number;
};

const databaseUrl = process.env.DATABASE_URL;
const sql = databaseUrl ? neon(databaseUrl) : null;

export async function savePaidOrder(order: PaidOrder): Promise<"saved" | "exists" | "skipped"> {
  if (!sql) return "skipped";

  await sql`
    CREATE TABLE IF NOT EXISTS paid_orders (
      checkout_session_id TEXT PRIMARY KEY,
      customer_email TEXT,
      amount_total INTEGER,
      currency TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  const result = await sql`
    INSERT INTO paid_orders (
      checkout_session_id,
      customer_email,
      amount_total,
      currency
    ) VALUES (
      ${order.checkoutSessionId},
      ${order.customerEmail},
      ${order.amountTotal},
      ${order.currency}
    )
    ON CONFLICT (checkout_session_id) DO NOTHING
  `;

  return result.length > 0 ? "saved" : "exists";
}

export async function listPaidOrders(query: PaidOrderQuery = {}): Promise<PaidOrder[]> {
  if (!sql) return [];

  const limit = query.limit ?? 50;
  const offset = query.offset ?? 0;
  const from = query.from ? new Date(query.from) : null;
  const to = query.to ? new Date(query.to) : null;
  const keyword = query.q?.trim() ? `%${query.q.trim()}%` : null;
  const sort = query.sort ?? "created_desc";
  const fromIso = from && !Number.isNaN(from.getTime()) ? from.toISOString() : null;
  const toIso = to && !Number.isNaN(to.getTime()) ? to.toISOString() : null;
  let rows;
  if (sort === "created_asc") {
    rows = await sql`
      SELECT checkout_session_id, customer_email, amount_total, currency, created_at
      FROM paid_orders
      WHERE (${fromIso}::timestamptz IS NULL OR created_at >= ${fromIso}::timestamptz)
        AND (${toIso}::timestamptz IS NULL OR created_at <= ${toIso}::timestamptz)
        AND (${keyword}::text IS NULL OR checkout_session_id ILIKE ${keyword} OR customer_email ILIKE ${keyword})
      ORDER BY created_at ASC
      LIMIT ${limit} OFFSET ${offset}
    `;
  } else if (sort === "amount_desc") {
    rows = await sql`
      SELECT checkout_session_id, customer_email, amount_total, currency, created_at
      FROM paid_orders
      WHERE (${fromIso}::timestamptz IS NULL OR created_at >= ${fromIso}::timestamptz)
        AND (${toIso}::timestamptz IS NULL OR created_at <= ${toIso}::timestamptz)
        AND (${keyword}::text IS NULL OR checkout_session_id ILIKE ${keyword} OR customer_email ILIKE ${keyword})
      ORDER BY amount_total DESC NULLS LAST, created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;
  } else if (sort === "amount_asc") {
    rows = await sql`
      SELECT checkout_session_id, customer_email, amount_total, currency, created_at
      FROM paid_orders
      WHERE (${fromIso}::timestamptz IS NULL OR created_at >= ${fromIso}::timestamptz)
        AND (${toIso}::timestamptz IS NULL OR created_at <= ${toIso}::timestamptz)
        AND (${keyword}::text IS NULL OR checkout_session_id ILIKE ${keyword} OR customer_email ILIKE ${keyword})
      ORDER BY amount_total ASC NULLS LAST, created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;
  } else {
    rows = await sql`
      SELECT checkout_session_id, customer_email, amount_total, currency, created_at
      FROM paid_orders
      WHERE (${fromIso}::timestamptz IS NULL OR created_at >= ${fromIso}::timestamptz)
        AND (${toIso}::timestamptz IS NULL OR created_at <= ${toIso}::timestamptz)
        AND (${keyword}::text IS NULL OR checkout_session_id ILIKE ${keyword} OR customer_email ILIKE ${keyword})
      ORDER BY created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;
  }

  return rows.map((row) => ({
    checkoutSessionId: String(row.checkout_session_id),
    customerEmail: row.customer_email ? String(row.customer_email) : null,
    amountTotal: row.amount_total === null ? null : Number(row.amount_total),
    currency: row.currency ? String(row.currency) : null,
    createdAt: new Date(String(row.created_at)).toISOString()
  }));
}

export async function countPaidOrders(query: PaidOrderQuery = {}): Promise<number> {
  if (!sql) return 0;
  const from = query.from ? new Date(query.from) : null;
  const to = query.to ? new Date(query.to) : null;
  const keyword = query.q?.trim() ? `%${query.q.trim()}%` : null;
  const fromIso = from && !Number.isNaN(from.getTime()) ? from.toISOString() : null;
  const toIso = to && !Number.isNaN(to.getTime()) ? to.toISOString() : null;

  const rows = await sql`
    SELECT COUNT(*)::int AS count
    FROM paid_orders
    WHERE (${fromIso}::timestamptz IS NULL OR created_at >= ${fromIso}::timestamptz)
      AND (${toIso}::timestamptz IS NULL OR created_at <= ${toIso}::timestamptz)
      AND (${keyword}::text IS NULL OR checkout_session_id ILIKE ${keyword} OR customer_email ILIKE ${keyword})
  `;

  return Number(rows[0]?.count ?? 0);
}

export async function summarizePaidOrders(query: PaidOrderQuery = {}): Promise<PaidOrderSummary> {
  if (!sql) return { count: 0, revenueMinor: 0, averageMinor: 0 };
  const from = query.from ? new Date(query.from) : null;
  const to = query.to ? new Date(query.to) : null;
  const keyword = query.q?.trim() ? `%${query.q.trim()}%` : null;
  const fromIso = from && !Number.isNaN(from.getTime()) ? from.toISOString() : null;
  const toIso = to && !Number.isNaN(to.getTime()) ? to.toISOString() : null;

  const rows = await sql`
    SELECT
      COUNT(*)::int AS count,
      COALESCE(SUM(amount_total), 0)::int AS revenue_minor
    FROM paid_orders
    WHERE (${fromIso}::timestamptz IS NULL OR created_at >= ${fromIso}::timestamptz)
      AND (${toIso}::timestamptz IS NULL OR created_at <= ${toIso}::timestamptz)
      AND (${keyword}::text IS NULL OR checkout_session_id ILIKE ${keyword} OR customer_email ILIKE ${keyword})
  `;

  const count = Number(rows[0]?.count ?? 0);
  const revenueMinor = Number(rows[0]?.revenue_minor ?? 0);
  return {
    count,
    revenueMinor,
    averageMinor: count > 0 ? Math.round(revenueMinor / count) : 0
  };
}

export async function pingDatabase(): Promise<boolean> {
  if (!sql) return false;
  try {
    await sql`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}
